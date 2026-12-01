"""The browser runs the committed .js files, so they must match their .jsx sources."""
import hashlib
import json
import pathlib
import re

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / "scripts/jsx-build-manifest.json").read_text())
SOURCES = sorted(p.relative_to(ROOT).as_posix() for d in ("frontend/app", "frontend/auth") for p in (ROOT / d).rglob("*.jsx"))
PAGES = sorted((ROOT / "frontend").rglob("*.html"))


def _sha(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()


def test_every_jsx_file_is_in_the_build():
    assert sorted(MANIFEST["files"]) == SOURCES


@pytest.mark.parametrize("src", SOURCES)
def test_compiled_js_is_up_to_date(src):
    entry = MANIFEST["files"][src]
    hint = "run: npm --prefix scripts ci && npm --prefix scripts run build"
    assert _sha(src) == entry["source"], f"{src} changed since the last build; {hint}"
    assert _sha(src[:-1]) == entry["output"], f"{src[:-1]} was edited by hand or is stale; {hint}"


@pytest.mark.parametrize("page", PAGES, ids=lambda p: p.relative_to(ROOT).as_posix())
def test_pages_load_compiled_js_not_babel(page):
    html = page.read_text()
    assert "text/babel" not in html and "@babel/standalone" not in html
    for src in re.findall(r'<script src="(/(?:app|login)/[^"]+)"', html):
        rel = "frontend/auth/" + src.split("/")[-1] if src.startswith("/login/") else "frontend" + src
        assert (ROOT / rel).is_file(), f"{page.name} loads {src}, which doesn't exist"


def test_compiled_scripts_are_served(client):
    assert client.get("/login/auth.js").status_code == 200
    assert client.get("/app/plantrip/App.js").status_code == 200
    assert client.get("/login/index.html").status_code == 404
    assert client.get("/login/..%2Fapp%2Findex.js").status_code == 404
