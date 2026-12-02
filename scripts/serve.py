#!/usr/bin/env python3
"""Serve the project directory without exposing it to the LAN."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
root = Path(__file__).resolve().parent.parent
class PortalHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

server = ThreadingHTTPServer(('127.0.0.1', 5500), partial(PortalHandler, directory=str(root)))
print('Chroniken der Drachen: http://127.0.0.1:5500/ (Strg+C zum Beenden)', flush=True)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
