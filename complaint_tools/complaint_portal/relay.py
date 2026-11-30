"""A real phone call to the voice agent, through Twilio ConversationRelay.

Someone dials the helpline number. Twilio answers, and asks our webhook (POST /api/voice/twilio) what to do. We answer
with <Connect><ConversationRelay>, so Twilio then opens a WebSocket to /api/voice/relay and, for the whole call:

    Twilio -> us:  {"type":"setup", "callSid", "from", ...}        the call has started
    Twilio -> us:  {"type":"prompt", "voicePrompt":"...", "last":true}   the caller said something (speech to text done)
    us -> Twilio:  {"type":"text", "token":"...", "last":true}     say this (text to speech is done by Twilio)
    Twilio -> us:  {"type":"dtmf", "digit":"2"}                    the caller pressed a key
    us -> Twilio:  {"type":"end"}                                  hang up

Twilio does the listening and the speaking, in its own voices; the agent (voice_agent.py) does the thinking. This file
only translates between the two. The caller's number comes from the phone network (the "from" field), exactly as for the
older Gather webhook, and only Indian mobile numbers are served. The message formats are from Twilio's ConversationRelay
documentation (checked November 2026); if Twilio changes them, this is the one file to change.

Honest limits: speech recognition of Kannada on a phone line is less reliable than English; text to speech in Kannada
uses Twilio's default Kannada voice; and each answer is sent when the model has finished it (not word by word), so the
caller waits about one to three seconds after speaking.
"""

import json
import re
import time
from typing import Any, Callable, Dict, Optional

from complaint_portal.voice import Turn, twiml_escape
from complaint_portal.whatsapp import indian_mobile

RELAY_PATH = "/api/voice/relay"
IDLE_SECONDS = 20.0            # how long to wait for the caller, on top of the time our own answer takes to be spoken
WORDS_PER_SECOND = 2.6
KANNADA_HINT = " To speak in Kannada, say Kannada, or press 2."
LANGUAGE_CODES = {"en": "en-IN", "kn": "kn-IN"}
NOT_INDIAN = "Sorry, this helpline works for Indian mobile numbers only. Goodbye."


def relay_address(public_url: str, host: str = "") -> str:
    """The wss:// address Twilio is told to connect to. Twilio signs exactly this string, so it is kept in one place."""
    base = (public_url or "").rstrip("/")
    if not base:
        base = "https://" + host
    return re.sub(r"^https?://", "wss://", base) + RELAY_PATH


def twiml_connect(url: str, greeting: str, language: str = "en-IN") -> bytes:
    """The answer to Twilio's first request: hand the call to ConversationRelay, which greets the caller at once."""
    return ('<?xml version="1.0" encoding="UTF-8"?><Response><Connect>'
            f'<ConversationRelay url="{twiml_escape(url)}" welcomeGreeting="{twiml_escape(greeting + KANNADA_HINT)}" '
            f'language="{twiml_escape(language)}" interruptible="speech" dtmfDetection="true"/>'
            "</Connect></Response>").encode("utf-8")


def speech_seconds(lines: Any) -> float:
    words = sum(len(str(line).split()) for line in lines)
    return min(25.0, 1.0 + words / WORDS_PER_SECOND)


class RelayCall:
    """One phone call. serve() runs until the caller or Twilio hangs up, so it belongs on the connection's own thread."""

    def __init__(self, ws: Any, agent: Any, sleep: Callable[[float], None] = time.sleep) -> None:
        self.ws = ws
        self.agent = agent
        self.sleep = sleep
        self.mobile = ""
        self.call_id = ""
        self.lang = "en"
        self.idle = IDLE_SECONDS

    def serve(self) -> None:
        while not self.ws.closed:
            try:
                raw = self.ws.recv(self.idle)
            except TimeoutError:
                if not self._heard(""):      # nothing said for a while: the agent asks again, and ends after a few
                    return
                continue
            if raw is None:
                return
            try:
                message = json.loads(raw)
            except ValueError:
                continue
            if not isinstance(message, dict):
                continue
            kind = message.get("type")
            if kind == "setup":
                if not self._setup(message):
                    return
            elif kind == "prompt" and self.mobile:
                if message.get("last") is False:
                    continue                  # a partial prompt: wait for the whole sentence
                if not self._heard(str(message.get("voicePrompt") or "")):
                    return
            elif kind == "dtmf" and self.mobile:
                self._key(str(message.get("digit") or ""))
            elif kind == "error":
                print("ConversationRelay error:", str(message.get("description") or "")[:200])

    # ------------------------------------------------------------------ messages

    def _setup(self, message: Dict[str, Any]) -> bool:
        mobile = indian_mobile(str(message.get("from") or ""))
        sid = re.sub(r"[^A-Za-z0-9]", "", str(message.get("callSid") or ""))[:60]
        if mobile is None or len(sid) < 8:
            self._say(Turn([NOT_INDIAN], end=True))
            return False
        self.mobile, self.call_id = mobile, "tw-" + sid
        self.agent.start(mobile, self.call_id, "en")    # the greeting was already spoken, by ConversationRelay
        self.idle = IDLE_SECONDS + speech_seconds([self.agent.greeting("en") + KANNADA_HINT])
        return True

    def _heard(self, text: str) -> bool:
        """The caller said something (or nothing). False when the call is over."""
        turn = self.agent.turn(self.mobile, self.call_id, text)
        return self._say(turn)

    def _key(self, digit: str) -> None:
        if digit in ("1", "2"):
            turn = self.agent.set_language(self.mobile, self.call_id, "kn" if digit == "2" else "en")
            if turn is not None:
                self._say(turn)

    def _say(self, turn: Turn) -> bool:
        """Send the answer to be spoken. Returns False if the call should end."""
        text = " ".join(line for line in turn.lines if line).strip()
        code = LANGUAGE_CODES.get(turn.lang, "en-IN")
        if turn.lang != self.lang:
            self.lang = turn.lang
            self.ws.send_text(json.dumps({"type": "language", "ttsLanguage": code, "transcriptionLanguage": code}))
        if text:
            self.ws.send_text(json.dumps({"type": "text", "token": text, "last": True, "lang": code}, ensure_ascii=False))
        self.idle = IDLE_SECONDS + speech_seconds(turn.lines)
        if turn.end:
            self.sleep(speech_seconds(turn.lines) + 0.5)    # let the goodbye be spoken before control goes back to Twilio
            self.ws.send_text(json.dumps({"type": "end"}))
            return False
        return not self.ws.closed
