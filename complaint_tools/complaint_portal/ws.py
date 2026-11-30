"""A small WebSocket (RFC 6455) for the server side, standard library only.

The portal's web server (http.server) has no WebSocket support, and a phone call through Twilio ConversationRelay
needs one: Twilio opens a WebSocket to us and sends what the caller said as text messages. This is only what that
needs: text messages in and out, ping and close. No extensions, no compression, no binary data.

How it is used (portal/server.py): the request handler checks the Upgrade headers and Twilio's signature, answers with
handshake_response(), and hands the connection's socket to WebSocket. Messages from a client must be masked (the RFC
requires it); an unmasked frame ends the connection.
"""

import base64
import hashlib
import socket
import struct
import threading
import time
from typing import Optional, Tuple

GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
MAX_MESSAGE_BYTES = 65_536


def accept_key(client_key: str) -> str:
    return base64.b64encode(hashlib.sha1((client_key + GUID).encode("ascii")).digest()).decode("ascii")


def handshake_response(client_key: str) -> bytes:
    return ("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
            f"Sec-WebSocket-Accept: {accept_key(client_key)}\r\n\r\n").encode("ascii")


class WebSocket:
    """One connection. recv() and send_text() may be used from different threads (sends are locked)."""

    def __init__(self, sock: socket.socket, max_message: int = MAX_MESSAGE_BYTES) -> None:
        self.sock = sock
        self.max_message = max_message
        self.closed = False
        self._buffer = b""
        self._send_lock = threading.Lock()

    # ------------------------------------------------------------------ receiving

    def _parse(self) -> Optional[Tuple[bool, int, bytes, int]]:
        """One whole frame from the front of the buffer: (fin, opcode, payload, bytes used). None if not all here yet."""
        data = self._buffer
        if len(data) < 2:
            return None
        fin, opcode = bool(data[0] & 0x80), data[0] & 0x0F
        masked, length, at = bool(data[1] & 0x80), data[1] & 0x7F, 2
        if length == 126:
            if len(data) < 4:
                return None
            length, at = struct.unpack("!H", data[2:4])[0], 4
        elif length == 127:
            if len(data) < 10:
                return None
            length, at = struct.unpack("!Q", data[2:10])[0], 10
        if not masked:
            raise ConnectionError("client frame was not masked")
        if length > self.max_message:
            raise ConnectionError("message too large")
        if len(data) < at + 4 + length:
            return None
        mask = data[at:at + 4]
        payload = bytearray(data[at + 4:at + 4 + length])
        for index in range(length):
            payload[index] ^= mask[index % 4]
        return fin, opcode, bytes(payload), at + 4 + length

    def _next_frame(self, deadline: float) -> Tuple[bool, int, bytes]:
        while True:
            parsed = self._parse()
            if parsed is not None:
                fin, opcode, payload, used = parsed
                self._buffer = self._buffer[used:]
                return fin, opcode, payload
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError
            self.sock.settimeout(remaining)
            try:
                chunk = self.sock.recv(65_536)
            except socket.timeout:
                raise TimeoutError from None
            if not chunk:
                raise ConnectionError("closed")
            self._buffer += chunk

    def recv(self, timeout: float = 30.0) -> Optional[str]:
        """The next text message. None when the other side closed. Raises TimeoutError if nothing came in time."""
        deadline = time.monotonic() + timeout
        parts = []
        total = 0
        try:
            while True:
                fin, opcode, payload = self._next_frame(deadline)
                if opcode == 0x8:                       # close
                    self.close()
                    return None
                if opcode == 0x9:                       # ping
                    self._send(0xA, payload[:125])
                    continue
                if opcode == 0xA:                       # pong
                    continue
                if opcode in (0x1, 0x0):                # text, or the continuation of a text message
                    parts.append(payload)
                    total += len(payload)
                    if total > self.max_message:
                        raise ConnectionError("message too large")
                    if fin:
                        return b"".join(parts).decode("utf-8")
                # binary and unknown frames are ignored
        except (ConnectionError, UnicodeDecodeError, OSError) as error:
            if isinstance(error, TimeoutError):
                raise
            self.close()
            return None

    # ------------------------------------------------------------------ sending

    def _send(self, opcode: int, payload: bytes) -> None:
        length = len(payload)
        if length < 126:
            head = bytes([0x80 | opcode, length])
        elif length < 65_536:
            head = bytes([0x80 | opcode, 126]) + struct.pack("!H", length)
        else:
            head = bytes([0x80 | opcode, 127]) + struct.pack("!Q", length)
        with self._send_lock:
            self.sock.settimeout(10)
            self.sock.sendall(head + payload)

    def send_text(self, text: str) -> bool:
        """Send one text message. False if the connection is already gone."""
        if self.closed:
            return False
        try:
            self._send(0x1, text.encode("utf-8"))
            return True
        except OSError:
            self.closed = True
            return False

    def close(self) -> None:
        if self.closed:
            return
        self.closed = True
        try:
            self._send(0x8, struct.pack("!H", 1000))
        except OSError:
            pass
