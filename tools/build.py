"""Assemble src/html/*.html en site/index.html et régénère la liste du cache."""
import hashlib, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
site = root / "site"
parts = sorted((root / "src/html").glob("*.html"))
(site / "index.html").write_text("".join(p.read_text("utf-8") for p in parts), "utf-8")
files = sorted(p for p in site.rglob("*") if p.is_file() and p.name not in ("sw.js", "assets.js"))
digest = hashlib.sha1(b"".join(p.read_bytes() for p in files)).hexdigest()[:8]
urls = ["./"] + [p.relative_to(site).as_posix() for p in files]
(site / "assets.js").write_text(f'self.VERSION="{digest}";\nself.ASSETS={json.dumps(urls)};\n', "utf-8")
print(len(parts), "fragments,", len(files), "fichiers, version", digest)
