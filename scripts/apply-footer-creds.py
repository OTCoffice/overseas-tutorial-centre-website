#!/usr/bin/env python3
"""Insert counsellor credential badge line into every footer-legal block (idempotent).

Usage: python3 scripts/apply-footer-creds.py [path-fragment]
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = 'class="footer-creds"'
ICEF = "https://www.icef.com/academy/courses/australia-education-agent-training-course-aeatc/"

TEXT_ZH = "顧問資格：澳洲合格教育代理顧問 QEAC #15434｜英國文化協會英國代理顧問培訓證書 #122644"
TEXT_EN = "Counsellor credentials: QEAC #15434 (Australia) · British Council UK Agent and Counsellor Training, cert. 122644"


def creds(lang_zh: bool) -> str:
    text = TEXT_ZH if lang_zh else TEXT_EN
    return (
        '<span class="footer-creds" style="display:inline-flex;align-items:center;justify-content:center;'
        'gap:8px;flex-wrap:wrap;text-align:center">'
        f'<a href="{ICEF}" target="_blank" rel="noopener" title="ICEF Academy QEAC #15434" '
        'style="text-decoration:none;line-height:0">'
        '<img src="/assets/badges/qeac-15434-dark.png" alt="ICEF Academy Badge: QEAC #15434" '
        'width="32" height="32" loading="lazy" style="display:block;width:32px;height:32px"></a>'
        f"<span>{text}</span></span>"
    )


OPEN = re.compile(r'(<div class="footer-legal">)')


def main() -> None:
    frag = sys.argv[1] if len(sys.argv) > 1 else ""
    changed = 0
    for path in ROOT.rglob("*.html"):
        rel = path.relative_to(ROOT).as_posix()
        if "node_modules" in rel or (frag and frag.strip("/") not in rel):
            continue
        html = path.read_text(encoding="utf-8")
        if MARK in html or '<div class="footer-legal">' not in html:
            continue
        m = re.search(r'<html[^>]*\blang="([^"]+)"', html[:2000])
        lang_zh = (m.group(1).lower().startswith("zh")) if m else rel.startswith("zh/")
        new = OPEN.sub(lambda mm: mm.group(1) + creds(lang_zh), html, count=1)
        if new != html:
            path.write_text(new, encoding="utf-8")
            changed += 1
    print(f"footer creds added: {changed}")


if __name__ == "__main__":
    main()
