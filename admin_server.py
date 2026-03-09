#!/usr/bin/env python3
"""
KPD Knowledge Center — Admin Server
Replaces: python3 -m http.server 8000

Run with:  python3 admin_server.py
Site:      http://localhost:8000/
Admin:     http://localhost:8000/admin  (admin / kpd2026)
"""

import base64
import json
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

ADMIN_USER = 'admin'
ADMIN_PASS = 'kpd2026'
PORT       = 8000

SITE_DIR = Path(__file__).parent
DATA_DIR = SITE_DIR / 'data'

API_MAP = {
    '/admin/api/release-notes': DATA_DIR / 'release-notes-tendering.json',
    '/admin/api/chapters':      DATA_DIR / 'wic-chapters.json',
    '/admin/api/topics':        DATA_DIR / 'topics.json',
}


class Handler(SimpleHTTPRequestHandler):

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE_DIR), **kwargs)

    # ── Auth ──────────────────────────────────────────────────────

    def _require_auth(self):
        auth = self.headers.get('Authorization', '')
        if auth.startswith('Basic '):
            try:
                user, pwd = base64.b64decode(auth[6:]).decode().split(':', 1)
                if user == ADMIN_USER and pwd == ADMIN_PASS:
                    return True
            except Exception:
                pass
        self.send_response(401)
        self.send_header('WWW-Authenticate', 'Basic realm="KPD Admin"')
        self.send_header('Content-Type', 'text/plain')
        self.end_headers()
        self.wfile.write(b'Unauthorized')
        return False

    # ── Routing ───────────────────────────────────────────────────

    def do_GET(self):
        path = self.path.split('?')[0].rstrip('/')
        if path == '/admin':
            if not self._require_auth():
                return
            self._serve_file(SITE_DIR / 'admin' / 'index.html', 'text/html; charset=utf-8')
        elif path in API_MAP:
            if not self._require_auth():
                return
            self._api_get(API_MAP[path])
        else:
            super().do_GET()

    def do_POST(self):
        path = self.path.split('?')[0].rstrip('/')
        if path in API_MAP:
            if not self._require_auth():
                return
            self._api_post(API_MAP[path])
        else:
            self.send_error(404)

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors_headers()
        self.end_headers()

    # ── API helpers ───────────────────────────────────────────────

    def _cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')

    def _api_get(self, filepath):
        data = filepath.read_bytes() if filepath.exists() else b'[]'
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self._cors_headers()
        self.end_headers()
        self.wfile.write(data)

    def _api_post(self, filepath):
        length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(length)
        try:
            json.loads(body)
        except ValueError:
            self.send_error(400, 'Invalid JSON')
            return
        DATA_DIR.mkdir(exist_ok=True)
        filepath.write_bytes(body)
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self._cors_headers()
        self.end_headers()
        self.wfile.write(b'{"ok":true}')

    def _serve_file(self, path, content_type):
        if not path.exists():
            self.send_error(404)
            return
        data = path.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, fmt, *args):
        print(f'  {self.address_string()}  {fmt % args}')


if __name__ == '__main__':
    DATA_DIR.mkdir(exist_ok=True)
    print(f'KPD Knowledge Center  →  http://localhost:{PORT}/')
    print(f'Admin panel           →  http://localhost:{PORT}/admin')
    print(f'Credentials           →  {ADMIN_USER} / {ADMIN_PASS}')
    HTTPServer(('', PORT), Handler).serve_forever()
