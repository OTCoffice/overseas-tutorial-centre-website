#!/usr/bin/env python3
"""Insert or refresh the counsellor training strip in every footer-legal block (idempotent).

Usage: python3 scripts/apply-footer-creds.py [path-fragment]
Edit ITEMS to add a training. Only list courses that have a completion record.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = "/zh/services/otc-credentials/"
B = "/assets/badges/"
# image (None = text tile), tile text, zh title, zh detail, en title, en detail
ITEMS = [
    ("qeac-15434-dark.png", "", "澳洲 QEAC", "#15434", "QEAC (Australia)", "#15434"),
    ("thumb-british-council-122644.png", "", "英國顧問培訓證書", "British Council #122644", "UK Agent and Counsellor", "British Council #122644"),
    ("thumb-study-nt-agent.png", "", "澳洲北領地代理培訓", "Study NT 結業證書", "Northern Territory Agent", "Study NT certificate"),
    (None, "CANADA", "加拿大代理課程", "ICEF CCEA 完成培訓", "Canada Agent Course", "ICEF CCEA training completed"),
    ("https://www.icef.com/academy/wp-json/badge/v1/embed/a2aTr000000ilknIAA", "", "美國 USCG", "ICEF USCG #1229", "US Course Graduate", "ICEF USCG #1229"),
    (None, "FR", "法國留學顧問培訓", "ICEF ASF 完成培訓", "Advising for Study in France", "ICEF ASF training completed"),
    (None, "JP", "日本代理培訓", "ICEF JEAC 完成培訓", "Japan Education Agent Course", "ICEF JEAC training completed"),
    (None, "MT", "馬耳他代理培訓", "ICEF MATC 完成培訓", "Malta Agent Training Course", "ICEF MATC training completed"),
    (None, "IE", "愛爾蘭代理培訓", "ICEF IEAC 完成培訓", "Ireland Education Agent Course", "ICEF IEAC training completed"),
    (None, "NZ", "紐西蘭代理課程", "ICEF NZEAC 完成培訓", "New Zealand Agent Course", "ICEF NZEAC training completed"),
    ("thumb-teachingenglish-2026.png", "", "英語教學培訓", "British Council 12 小時", "TeachingEnglish Training", "British Council, 12 hours"),
]


FLAG = {"CANADA": "🍁", "USA": "★", "NZ": "✦", "FR": "✦", "JP": "✦", "MT": "✦", "IE": "✦"}


def creds(zh: bool) -> str:
    cells = []
    for img, tile, zt, zd, et, ed in ITEMS:
        title, detail = (zt, zd) if zh else (et, ed)
        if img:
            w = 46 if img.startswith(("qeac", "https://")) else 33
            src = img if img.startswith("https://") else B + img
            mark = (f'<img src="{src}" alt="{title}" width="{w}" height="46" loading="lazy" '
                    f'style="display:block;width:{w}px;height:46px;object-fit:contain;border-radius:2px">')
        else:
            mark = ('<svg aria-hidden="true" viewBox="0 0 66 92" width="33" height="46" '
                    'style="flex:none;background:#fff;border-radius:2px">'
                    f'<text x="33" y="44" text-anchor="middle" font-size="30" fill="#b3261e">{FLAG[tile]}</text>'
                    f'<text x="33" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#b3261e" '
                    f'textLength="{min(58, len(tile) * 11)}" lengthAdjust="spacingAndGlyphs">{tile}</text></svg>')
        href = PAGE + ("#uscg-1229" if "USCG #1229" in detail else {"FR": "#asf-training", "JP": "#jeac-training", "MT": "#matc-training", "IE": "#ieac-training"}.get(tile, ""))
        cells.append(
            f'<a href="{href}" style="display:flex;align-items:center;gap:7px;text-decoration:none;color:inherit;'
            f'text-align:left;line-height:1.35">{mark}<span><b style="display:block;font-weight:600">{title}</b>'
            f'<span style="display:block;opacity:.75">{detail}</span></span></a>'
        )
    head = "顧問培訓與證書（海外督導 OTC）" if zh else "Counsellor training (Overseas Tutorial Centre Ltd)"
    return (
        '<span class="footer-creds" style="display:flex;flex-direction:column;align-items:center;gap:8px;'
        'width:100%;flex:0 0 100%;text-align:center;font-size:12px">'
        f'<span>{head}</span>'
        '<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 22px">'
        + "".join(cells) + "</span><!--/footer-creds--></span>"
    )


NEW_RE = re.compile(r'<span class="footer-creds".*?<!--/footer-creds--></span>', re.S)
OLD_RE = re.compile(r'<span class="footer-creds".*?</span></span>', re.S)
OPEN = '<div class="footer-legal">'


def apply(html: str, zh: bool) -> str:
    block = creds(zh)
    if "<!--/footer-creds-->" in html:
        return NEW_RE.sub(lambda m: block, html)
    if 'class="footer-creds"' in html:
        return OLD_RE.sub(lambda m: creds(not ('Counsellor credentials' in m.group(0))), html)
    return html.replace(OPEN, OPEN + block, 1)


def main() -> None:
    frag = sys.argv[1].strip("/") if len(sys.argv) > 1 else ""
    changed = 0
    files = list(ROOT.rglob("*.html")) + [ROOT / "site.js"]
    for path in files:
        rel = path.relative_to(ROOT).as_posix()
        if "node_modules" in rel or (frag and frag not in rel):
            continue
        html = path.read_text(encoding="utf-8")
        if OPEN not in html:
            continue
        m = re.search(r'<html[^>]*\blang="([^"]+)"', html[:2000])
        zh = m.group(1).lower().startswith("zh") if m else rel.startswith("zh/")
        new = apply(html, zh)
        if new != html:
            path.write_text(new, encoding="utf-8")
            changed += 1
    # pages stored as a JSON string inside a module
    for path in [ROOT / "content" / "grant-funding.cjs"]:
        src = path.read_text(encoding="utf-8")
        head, sep, body = src.partition("module.exports=()=>")
        if sep and not frag:
            html = json.loads(body.strip().rstrip(";"))
            new = apply(html, True)
            if new != html:
                path.write_text(head + sep + json.dumps(new, ensure_ascii=False), encoding="utf-8")
                changed += 1
    print(f"footer creds updated: {changed}")


if __name__ == "__main__":
    main()
