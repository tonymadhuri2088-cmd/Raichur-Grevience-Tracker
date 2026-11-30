"""Tests for the phone side of the AI voice agent: the WebSocket, the ConversationRelay messages, and the signed
handshake. A fake Twilio opens a real connection to a real (test) server and plays a whole call. No internet is used."""

import base64
import http.client
import importlib.util
import json
import os
import socket
import struct
import sys
import threading
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "complaint_tools"))

# pylint: disable=wrong-import-position
from complaint_portal import relay, ws  # noqa: E402
from complaint_portal.auth import Sessions, hash_password  # noqa: E402
from complaint_portal.rules import DISTRICT_HEAD, FIELDS  # noqa: E402
from complaint_portal.store import Store  # noqa: E402
from complaint_portal.voice import Turn, VoiceHelpline  # noqa: E402
from complaint_portal.voice_agent import AgentModel, VoiceAgent, spoken_id  # noqa: E402
from complaint_portal.whatsapp import TwilioChannel  # noqa: E402
from complaint_portal.workflow import Portal  # noqa: E402

_spec = importlib.util.spec_from_file_location("portal_server_relay", ROOT / "portal" / "server.py")
portal_server = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(portal_server)

MOBILE = "9876543210"
HASH = hash_password("portal-test-pass")
NOW = datetime(2026, 11, 10, 9, 0, tzinfo=timezone.utc)
TOKEN = "secret-token"
PUBLIC = "https://demo.example"
RELAY_URL = "wss://demo.example/api/voice/relay"


# ------------------------------------------------------------------ a tiny WebSocket client (what Twilio does)
def masked(text, opcode=0x1, fin=True):
    payload = text.encode("utf-8") if isinstance(text, str) else text
    mask = b"\x01\x02\x03\x04"
    head = bytes([(0x80 if fin else 0) | opcode])
    if len(payload) < 126:
        head += bytes([0x80 | len(payload)])
    else:
        head += bytes([0x80 | 126]) + struct.pack("!H", len(payload))
    return head + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(payload))


def read_message(sock, timeout=10):
    """The next text frame the server sent (server frames are not masked)."""
    sock.settimeout(timeout)

    def take(n):
        data = b""
        while len(data) < n:
            chunk = sock.recv(n - len(data))
            if not chunk:
                raise ConnectionError("closed")
            data += chunk
        return data

    while True:
        first, second = take(2)
        length = second & 0x7F
        if length == 126:
            length = struct.unpack("!H", take(2))[0]
        payload = take(length)
        opcode = first & 0x0F
        if opcode == 0x1:
            return json.loads(payload.decode("utf-8"))
        if opcode == 0x8:
            return None


def open_socket(port, path="/api/voice/relay", signature=None, key=None):
    sock = socket.create_connection(("127.0.0.1", port), timeout=10)
    key = key or base64.b64encode(b"0123456789abcdef").decode()
    lines = [f"GET {path} HTTP/1.1", f"Host: 127.0.0.1:{port}", "Upgrade: websocket", "Connection: Upgrade",
             f"Sec-WebSocket-Key: {key}", "Sec-WebSocket-Version: 13"]
    if signature:
        lines.append(f"X-Twilio-Signature: {signature}")
    sock.sendall(("\r\n".join(lines) + "\r\n\r\n").encode())
    head = b""
    while b"\r\n\r\n" not in head:
        head += sock.recv(1)
    return sock, head.decode(), key


def good_signature():
    return TwilioChannel("", TOKEN, "", PUBLIC).expected_signature(RELAY_URL, {})


# ------------------------------------------------------------------ the fake Claude and the server
@pytest.fixture
def portal(raichur, tmp_path):
    store = Store(tmp_path / "portal.db")
    for field in FIELDS:
        for level in ("depot", "deputy_ae", "area_engineer", "superintendent_engineer"):
            store.insert_officer(f"{field}.{level}", f"{FIELDS[field]} {level}", field, level, HASH)
    store.insert_officer("district.head", "Collectorate", "all", DISTRICT_HEAD, HASH)
    return Portal(store)


class Replies:
    def __init__(self, *answers):
        self.answers = list(answers)

    def __call__(self, url, headers, body):
        answer = self.answers.pop(0)
        if callable(answer):
            answer = answer(json.loads(body))
        return 200, json.dumps({"content": answer})


def text(words):
    return [{"type": "text", "text": words}]


def tool(name, tool_input=None, tool_id="t1"):
    return [{"type": "tool_use", "id": tool_id, "name": name, "input": tool_input or {}}]


def run_server(portal, monkeypatch, *answers, key=True):
    monkeypatch.setenv("TWILIO_AUTH_TOKEN", TOKEN)
    monkeypatch.setenv("PUBLIC_URL", PUBLIC)
    helpline = VoiceHelpline(portal, None, clock=lambda: NOW)
    agent = VoiceAgent(portal, helpline, AgentModel("k", transport=Replies(*answers)) if key else None, clock=lambda: NOW)
    httpd = portal_server.make_server("127.0.0.1", 0, portal, Sessions(), Sessions(portal.store, "citizen"), voice=agent)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def post_twilio(port, params):
    signature = TwilioChannel("", TOKEN, "", PUBLIC).expected_signature(PUBLIC + "/api/voice/twilio", params)
    connection = http.client.HTTPConnection("127.0.0.1", port, timeout=10)
    connection.request("POST", "/api/voice/twilio", urllib.parse.urlencode(params),
                       {"Content-Type": "application/x-www-form-urlencoded", "X-Twilio-Signature": signature})
    response = connection.getresponse()
    return response.status, response.read().decode()


# ------------------------------------------------------------------ the WebSocket on its own
def test_the_handshake_key_matches_the_example_in_the_rfc():
    assert ws.accept_key("dGhlIHNhbXBsZSBub25jZQ==") == "s3pPLMBiTxaQ9kYGzzhZRbK+xOo="


def test_text_messages_ping_and_close_work():
    server_side, client_side = socket.socketpair()
    connection = ws.WebSocket(server_side)
    client_side.sendall(masked("hello") + masked(b"", opcode=0x9) + masked("x" * 300))
    assert connection.recv(2) == "hello"
    assert connection.recv(2) == "x" * 300                  # the ping in between was answered, not returned
    assert client_side.recv(2) == bytes([0x8A, 0])           # a pong
    assert connection.send_text("hi there")
    assert client_side.recv(10) == bytes([0x81, 8]) + b"hi there"
    client_side.sendall(masked(struct.pack("!H", 1000), opcode=0x8))
    assert connection.recv(2) is None and connection.closed


def test_a_message_in_two_frames_is_joined_and_silence_times_out():
    server_side, client_side = socket.socketpair()
    connection = ws.WebSocket(server_side)
    client_side.sendall(masked("hel", fin=False) + masked("lo", opcode=0x0))
    assert connection.recv(2) == "hello"
    with pytest.raises(TimeoutError):
        connection.recv(0.1)


def test_an_unmasked_or_oversized_frame_ends_the_connection():
    server_side, client_side = socket.socketpair()
    connection = ws.WebSocket(server_side, max_message=100)
    client_side.sendall(bytes([0x81, 5]) + b"hello")        # not masked
    assert connection.recv(2) is None
    server_side, client_side = socket.socketpair()
    connection = ws.WebSocket(server_side, max_message=100)
    client_side.sendall(masked("y" * 200))
    assert connection.recv(2) is None


# ------------------------------------------------------------------ the TwiML and the relay logic
def test_the_connect_twiml_hands_the_call_to_conversationrelay():
    xml = relay.twiml_connect(RELAY_URL, 'Hello & "welcome"', "en-IN").decode()
    assert "<Connect><ConversationRelay" in xml and f'url="{RELAY_URL}"' in xml
    assert "Hello &amp; &quot;welcome&quot;" in xml and "say Kannada" in xml and 'dtmfDetection="true"' in xml


def test_the_relay_address_is_wss():
    assert relay.relay_address("https://a.example/") == "wss://a.example/api/voice/relay"


class FakeSocket:
    def __init__(self, incoming):
        self.incoming = list(incoming)
        self.sent = []
        self.closed = False

    def recv(self, timeout):
        item = self.incoming.pop(0)
        if item == "TIMEOUT":
            raise TimeoutError
        return item

    def send_text(self, message):
        self.sent.append(json.loads(message))
        return True


class FakeAgent:
    def __init__(self, turns):
        self.turns, self.heard, self.started = list(turns), [], []

    def greeting(self, lang):
        return "Hello"

    def start(self, mobile, call_id, language=None):
        self.started.append((mobile, call_id))

    def turn(self, mobile, call_id, heard):
        self.heard.append(heard)
        return self.turns.pop(0)

    def set_language(self, mobile, call_id, language):
        return Turn(["ನಮಸ್ಕಾರ"], lang=language)


def setup_message(sender="+919876543210"):
    return json.dumps({"type": "setup", "callSid": "CA1234567890abcdef", "from": sender, "customParameters": {}})


def test_a_call_over_the_relay_messages():
    socket_ = FakeSocket([setup_message(),
                          json.dumps({"type": "prompt", "voicePrompt": "water is not coming", "last": False}),
                          json.dumps({"type": "prompt", "voicePrompt": "water is not coming", "last": True}),
                          json.dumps({"type": "interrupt"}), "not json", json.dumps({"type": "dtmf", "digit": "2"}),
                          json.dumps({"type": "prompt", "voicePrompt": "bye", "last": True})])
    agent = FakeAgent([Turn(["Sorry about that.", "Where is it?"]), Turn(["Goodbye."], end=True)])
    slept = []
    relay.RelayCall(socket_, agent, sleep=slept.append).serve()
    assert agent.started == [(MOBILE, "tw-CA1234567890abcdef")]
    assert agent.heard == ["water is not coming", "bye"]                # the partial prompt was not used
    spoken = [m for m in socket_.sent if m["type"] == "text"]
    assert spoken[0] == {"type": "text", "token": "Sorry about that. Where is it?", "last": True, "lang": "en-IN"}
    assert {"type": "language", "ttsLanguage": "kn-IN", "transcriptionLanguage": "kn-IN"} in socket_.sent   # key 2: Kannada
    assert socket_.sent[-1] == {"type": "end"} and slept                                   # hung up after the goodbye


def test_silence_on_the_line_is_handed_to_the_agent():
    socket_ = FakeSocket([setup_message(), "TIMEOUT", "TIMEOUT"])
    agent = FakeAgent([Turn(["I did not hear anything."]), Turn(["Goodbye."], end=True)])
    relay.RelayCall(socket_, agent, sleep=lambda seconds: None).serve()
    assert agent.heard == ["", ""] and socket_.sent[-1] == {"type": "end"}


def test_a_foreign_number_is_told_so_and_hung_up_on():
    socket_ = FakeSocket([setup_message("+14155550000")])
    relay.RelayCall(socket_, FakeAgent([]), sleep=lambda seconds: None).serve()
    assert "Indian mobile numbers" in socket_.sent[0]["token"] and socket_.sent[-1] == {"type": "end"}


# ------------------------------------------------------------------ over a real connection
def test_the_phone_webhook_hands_the_call_to_the_relay(portal, monkeypatch):
    httpd = run_server(portal, monkeypatch)
    try:
        status, body = post_twilio(httpd.server_address[1], {"CallSid": "CA1234567890abcdef", "From": "+919876543210"})
        assert status == 200 and f'url="{RELAY_URL}"' in body and "<Gather" not in body
        assert "Grievance Support Center" in body
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_without_a_key_the_webhook_stays_on_the_gather_menu(portal, monkeypatch):
    httpd = run_server(portal, monkeypatch, key=False)
    try:
        status, body = post_twilio(httpd.server_address[1], {"CallSid": "CA1234567890abcdef", "From": "+919876543210"})
        assert status == 200 and "<Gather" in body and "ConversationRelay" not in body
        sock, head, _ = open_socket(httpd.server_address[1], signature=good_signature())
        assert " 404 " in head.splitlines()[0]
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_a_whole_phone_call_registers_a_complaint(portal, monkeypatch):
    portal.sign_up_citizen("Ravi Kumar", MOBILE, "12 Station Road, near the market", 12, now=NOW)
    proposal = {"kind": "civic", "category": "garbage_sanitation",
                "problem": "Garbage has not been collected for five days near the main market",
                "place": "Main market road, ward 12 side"}
    httpd = run_server(portal, monkeypatch,
                       tool("propose_complaint", proposal), text("Garbage not collected for five days near the main market. Is that correct?"),
                       tool("submit_complaint"),
                       lambda request: text("Done. Your complaint ID is " + json.loads(request["messages"][-1]["content"][0]["content"])["complaint_id"] + "."))
    try:
        sock, head, key = open_socket(httpd.server_address[1], signature=good_signature())
        assert " 101 " in head.splitlines()[0] and ws.accept_key(key) in head
        sock.sendall(masked(setup_message()))
        sock.sendall(masked(json.dumps({"type": "prompt", "voicePrompt": "garbage is not collected near the main market for five days", "last": True})))
        first = read_message(sock)
        assert first["type"] == "text" and first["last"] is True and "Is that correct" in first["token"]
        assert portal.store.list_complaints("citizen_contact = ?", (MOBILE,)) == []
        sock.sendall(masked(json.dumps({"type": "prompt", "voicePrompt": "yes", "last": True})))
        second = read_message(sock)
        cid = portal.store.list_complaints("citizen_contact = ?", (MOBILE,))[0]["id"]
        assert spoken_id(cid) in second["token"]
        sock.close()
    finally:
        httpd.shutdown()
        httpd.server_close()


@pytest.mark.parametrize("signature", [None, "not-a-signature"])
def test_a_connection_without_twilios_signature_is_refused(portal, monkeypatch, signature):
    httpd = run_server(portal, monkeypatch)
    try:
        sock, head, _ = open_socket(httpd.server_address[1], signature=signature)
        assert " 403 " in head.splitlines()[0]
        sock.close()
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_the_https_form_of_the_address_is_accepted_too(portal, monkeypatch):
    httpd = run_server(portal, monkeypatch)
    try:
        signature = TwilioChannel("", TOKEN, "", PUBLIC).expected_signature("https://demo.example/api/voice/relay", {})
        sock, head, _ = open_socket(httpd.server_address[1], signature=signature)
        assert " 101 " in head.splitlines()[0]
        sock.close()
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_a_plain_request_to_the_relay_path_is_not_a_websocket(portal, monkeypatch):
    httpd = run_server(portal, monkeypatch)
    try:
        connection = http.client.HTTPConnection("127.0.0.1", httpd.server_address[1], timeout=10)
        connection.request("GET", "/api/voice/relay")
        assert connection.getresponse().status == 404
    finally:
        httpd.shutdown()
        httpd.server_close()
        assert os.environ.get("PUBLIC_URL") == PUBLIC     # (monkeypatch undoes it after the test)


# ------------------------------------------------------------------ the call page
def test_the_call_page_has_the_support_call_controls_and_says_which_mode_it_is_in(portal, monkeypatch):
    httpd = run_server(portal, monkeypatch)
    try:
        port = httpd.server_address[1]
        connection = http.client.HTTPConnection("127.0.0.1", port, timeout=10)
        connection.request("GET", "/call")
        page = connection.getresponse().read().decode("utf-8")
        for needle in ("Start Voice Call", "End Call", 'id="muteButton"', 'id="wave"', 'id="typeForm"', 'id="micText"',
                       "interimResults = true", "getUserMedia", "reply.shown"):
            assert needle in page, needle
        connection.request("GET", "/api/voice/info")
        assert json.loads(connection.getresponse().read())["mode"] == "ai"
    finally:
        httpd.shutdown()
        httpd.server_close()
    httpd = run_server(portal, monkeypatch, key=False)
    try:
        connection = http.client.HTTPConnection("127.0.0.1", httpd.server_address[1], timeout=10)
        connection.request("GET", "/api/voice/info")
        assert json.loads(connection.getresponse().read())["mode"] == "menu"
    finally:
        httpd.shutdown()
        httpd.server_close()
