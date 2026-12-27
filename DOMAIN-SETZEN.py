#!/usr/bin/env python3
"""Ersetzt den Platzhalter durch Ihre echte Domain in allen Dateien.
Aufruf:  python3 DOMAIN-SETZEN.py https://www.ihre-domain.de
"""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
    sys.exit("Aufruf: python3 DOMAIN-SETZEN.py https://www.ihre-domain.de")
new = sys.argv[1].rstrip("/")
old = "https://DEINE-DOMAIN.de"
n = 0
for p in pathlib.Path(__file__).parent.rglob("*"):
    if p.suffix in {".html", ".xml", ".txt", ".webmanifest"} and p.is_file():
        s = p.read_text(encoding="utf-8")
        if old in s:
            p.write_text(s.replace(old, new), encoding="utf-8"); n += 1
print(f"Fertig: {n} Dateien aktualisiert -> {new}")
