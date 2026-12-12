"""Preview server for the static DRW Skincare site.

Serves files from the repository root on $PORT (default 3000) and hides
internal folders (dotfiles, memory, backend, frontend, test reports).
"""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

SITE_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BLOCKED = ("memory", "backend", "frontend", "test_reports", "node_modules")


class SiteHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        parts = [p for p in self.path.split("?", 1)[0].split("/") if p]
        if parts and (parts[0] in BLOCKED or any(p.startswith(".") for p in parts)):
            self.send_error(404, "Not Found")
            return None
        return super().send_head()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "3000"))
    host = os.environ.get("HOST", "0.0.0.0")
    handler = partial(SiteHandler, directory=SITE_ROOT)
    ThreadingHTTPServer((host, port), handler).serve_forever()
