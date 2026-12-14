"""Replace the CV's website line, preserving all other pages and links."""
import argparse
import os
from pathlib import Path
from urllib.parse import urlsplit
import pymupdf as pdf

OLD = "https://mlbuson.github.io/Llautaro-Cv/"
PENDING = "Portfolio en preparaci\u00f3n"
def update(path: Path, url: str | None):
    if url:
        parsed = urlsplit(url)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or parsed.query or parsed.fragment or parsed.hostname.endswith(".github.io"):
            raise ValueError("Expected the canonical HTTPS portfolio URL, not GitHub Pages")
        url = url.rstrip("/") + "/"
    replacement = url or PENDING
    with pdf.open(path) as doc:
        if len(doc) != 7:
            raise ValueError("Unexpected CV layout; review PDF before editing")
        page = doc[0]
        hits = [(marker, rect) for marker in (OLD, PENDING) for rect in page.search_for(marker)]
        if len(hits) != 1:
            raise ValueError("Expected exactly one website line in CV")
        marker, rect = hits[0]
        baseline = next(s["origin"][1] for b in page.get_text("dict")["blocks"] if "lines" in b for l in b["lines"] for s in l["spans"] if marker in s["text"])
        box = pdf.Rect(rect.x0 - .4, rect.y0 - .4, rect.x1 + .4, rect.y1 + 1.8)
        for link in page.get_links():
            if link["from"].intersects(rect):
                page.delete_link(link)
        page.add_redact_annot(box, fill=(1, 1, 1), cross_out=False)
        page.apply_redactions(images=0, graphics=2, text=0)
        size = min(12.0, 315 / max(1, pdf.get_text_length(replacement, fontname="helv", fontsize=1)))
        if size < 9:
            raise ValueError("Website URL too long for CV layout")
        width = pdf.get_text_length(replacement, fontname="helv", fontsize=size)
        color = (0.27, 0.47, 0.53) if url else (0.29, 0.32, 0.36)
        page.insert_text((rect.x0, baseline), replacement, fontsize=size, fontname="helv", color=color)
        if url:
            page.draw_line((rect.x0, baseline + 1.2), (rect.x0 + width, baseline + 1.2), color=color, width=.45)
            page.insert_link({"kind":pdf.LINK_URI,"from":pdf.Rect(rect.x0, baseline-size, rect.x0+width, baseline+3),"uri":url})
        tmp = path.with_suffix(".updated.pdf")
        doc.save(tmp, garbage=4, deflate=True)
    with pdf.open(tmp) as result:
        assert len(result) == 7
        assert not any(OLD in p.get_text() for p in result)
        assert not any("github.io" in l.get("uri","") for p in result for l in p.get_links())
        assert replacement in result[0].get_text()
        if url:
            assert any(l.get("uri") == url for l in result[0].get_links())
    tmp.replace(path)
    print("CV verified: 7 pages; website:", replacement)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("pdf", type=Path)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--url")
    group.add_argument("--netlify", action="store_true")
    args = parser.parse_args()
    url = args.url
    if args.netlify:
        url = os.environ.get("URL")
        if not url:
            parser.error("Missing Netlify canonical URL")
    update(args.pdf, url)
