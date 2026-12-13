#!/usr/bin/env python3
"""lire-source.py — lit une page officielle et la rend en texte propre (Markdown), avec un vrai navigateur.

Pourquoi (2026-12-10) : en vérifiant les chiffres de 22 sites contre leurs sources, plusieurs pages officielles
répondaient 403 à une lecture simple (Parlement britannique, Scottish Water, DMV de l'Illinois) ou n'affichaient
leurs chiffres qu'après exécution du JavaScript. Les chiffres restaient « non vérifiés ». crawl4ai ouvre la page
dans Chromium et en sort le texte utile. Accord de l'éditeur le 2026-12-10 (« ok pour crawl4ai à intégrer »).

Usage : ~/Documents/GitHub/_trame/.venv-crawl4ai/bin/python lire-source.py <url> [<url>...] [--max=20000]
Sortie : pour chaque adresse, « ### <url> (HTTP <code>) » puis le texte. Code 1 si une adresse n'a rien rendu.
Installation (une fois) : python3 -m venv _trame/.venv-crawl4ai && _trame/.venv-crawl4ai/bin/pip install crawl4ai
                          && _trame/.venv-crawl4ai/bin/crawl4ai-setup
"""
import asyncio, os, sys
os.environ.setdefault("CRAWL4AI_NO_CLOUD_NOTICE", "1")
from crawl4ai import AsyncWebCrawler, BrowserConfig, CrawlerRunConfig, CacheMode

args = sys.argv[1:]
MAX = int(next((a.split("=")[1] for a in args if a.startswith("--max=")), 20000))
urls = [a for a in args if not a.startswith("--")]
if not urls:
    sys.exit(__doc__)


async def main():
    vide = 0
    async with AsyncWebCrawler(config=BrowserConfig(headless=True, verbose=False)) as c:
        for u in urls:
            r = await c.arun(u, config=CrawlerRunConfig(cache_mode=CacheMode.BYPASS, page_timeout=45000, verbose=False))
            texte = (getattr(r.markdown, "raw_markdown", None) or str(r.markdown or "")).strip() if r.success else ""
            print(f"### {u} (HTTP {r.status_code})")
            print(texte[:MAX] if texte else f"RIEN : {r.error_message or 'page vide'}")
            vide += not texte
    return 1 if vide else 0

sys.exit(asyncio.run(main()))
