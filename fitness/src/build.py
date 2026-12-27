"""Builds ../index.html (one file, ES5) from the sources in this folder. Run: python3 build.py"""
import os
h = os.path.dirname(os.path.abspath(__file__))
r = lambda n: open(os.path.join(h, n), encoding="utf-8").read()
js = "\n".join(r(n) for n in ("nacl-fast.min.js", "moves.js", "data.js", "app.js", "sync.js", "store.js", "main.js"))
page = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Strong Together">
<title>Strong Together</title>
<link rel="apple-touch-icon" sizes="180x180" href="../icons/fitness.png?v=2">
<style>
%s</style></head><body>
<div id="top"></div><div id="main"></div><div id="nav"></div><div id="play"></div><div id="toast" role="status"></div>
<script>
%s</script></body></html>
""" % (r("style.css"), js)
open(os.path.join(h, "..", "index.html"), "w", encoding="utf-8").write(page)
