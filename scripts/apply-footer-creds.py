#!/usr/bin/env python3
"""Compatibility wrapper; the canonical footer renderer is shared with pageShell,
the production build and the local preview. Optional path-fragment and --check
are forwarded to the Node CLI. No independent credential list is maintained.
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
if __name__ == "__main__":
    raise SystemExit(subprocess.call(
        ["node", str(ROOT / "scripts" / "sync-footer-creds.cjs"), *sys.argv[1:]],
        cwd=ROOT,
    ))
