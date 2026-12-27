#!/usr/bin/env python3
"""links.py : every address and #anchor inside dist/ must exist, and no page may repeat an id. Exit 1 with the list."""
import html, os, re, sys, urllib.parse
D = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist"))
pages = {"/" + os.path.relpath(os.path.join(d, f), D): open(os.path.join(d, f), encoding="utf-8").read() for d, _, fs in os.walk(D) for f in fs if f.endswith(".html")}
ids = {p: re.findall(r'\sid="([^"]+)"', re.sub(r"(?s)<(script|svg|template)\b.*?</\1>", "", t)) for p, t in pages.items()}
bad = {f"{p}: id {i} twice" for p, l in ids.items() for i in l if l.count(i) > 1}
n = 0
for p, t in pages.items():
    for u in re.findall(r'(?:href|src|poster|data-copy|data-webm|data-mp4)="([^"]+)"', t):
        u = html.unescape(u)
        if re.match(r"[a-z]+:|//", u): continue
        n += 1
        at = urllib.parse.urlsplit(urllib.parse.urljoin(p, u)); f = urllib.parse.unquote(at.path)
        f += "index.html" if f.endswith("/") else ""
        if not os.path.isfile(D + f): bad.add(f"{p}: {u} is nowhere")
        elif at.fragment and f in ids and urllib.parse.unquote(at.fragment) not in ids[f]: bad.add(f"{p}: {u} has no such place")
print(f"{len(pages)} pages, {n} links, {len(bad)} wrong"); print("\n".join(sorted(bad))); sys.exit(bool(bad))
