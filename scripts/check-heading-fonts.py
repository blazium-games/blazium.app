"""Check the headings of every localized page against the shipped font subsets."""
from functools import lru_cache
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import unicodedata

from fontTools.ttLib import TTFont

FONTS = Path("node_modules/@fontsource-variable")
FALLBACK = {"zh-cn": "sc", "zh-tw": "tc", "ja": "jp", "ko": "kr"}


class Heading(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = ""
        self.svg = 0

    def handle_starttag(self, tag, attrs):
        if tag == "svg":
            self.svg += 1

    def handle_endtag(self, tag):
        if tag == "svg":
            self.svg -= 1

    def handle_data(self, data):
        if not self.svg:
            self.text += data


@lru_cache
def coverage(sheet):
    # A character must be available to the browser under both the stylesheet's
    # unicode-range and the actual font's Unicode character map.
    result = set()
    for face in re.findall(r"@font-face\s*\{([^}]*)\}", sheet.read_text(encoding="utf-8")):
        file = re.search(r"url\(([^)]+\.woff2)\)", face)
        if not file:
            raise ValueError(f"No local woff2 in {sheet}")
        with TTFont(sheet.parent / file[1], lazy=True) as font:
            chars = set(font.getBestCmap())
        ranges = re.search(r"unicode-range:\s*([^;]+);", face)
        if ranges:
            allowed = set()
            for item in ranges[1].split(","):
                low, _, high = item.strip().removeprefix("U+").partition("-")
                allowed.update(range(int(low, 16), int(high or low, 16) + 1))
            chars.intersection_update(allowed)
        result.update(chars)
    if not result:
        raise ValueError(f"Empty font coverage in {sheet}")
    return result


def check():
    primary = coverage(FONTS / "roboto/wght.css")
    pages = count = 0
    missing = set()
    for line in sys.stdin:
        row = json.loads(line)
        lang = FALLBACK.get(row["locale"])
        fallback = coverage(FONTS / f"noto-sans-{lang}/index.css") if lang else set()
        pages += 1
        for fragment in row["headings"]:
            parser = Heading()
            parser.feed(fragment)
            count += 1
            for char in unicodedata.normalize("NFC", parser.text):
                if char.isspace() or unicodedata.category(char) == "Cf":
                    continue
                if ord(char) not in primary and ord(char) not in fallback:
                    missing.add(f"{row['path']} U+{ord(char):04X} {char!r} in {parser.text[:100]!r}")
    if not pages or not count:
        raise SystemExit("No headings were checked")
    print(f"Checked {count} headings on {pages} localized pages")
    if missing:
        raise SystemExit("Missing heading glyphs\n" + "\n".join(sorted(missing)))


if __name__ == "__main__":
    check()
