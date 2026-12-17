#!/usr/bin/env python3
"""Design Buddy static HTML checker (stdlib only).

Usage:
  python3 html_audit.py page.html [more.html ...]   -> JSON findings on stdout
  python3 html_audit.py --contrast "#5c5c5c" "#ffffff"  -> contrast ratio

Static checks only: it reads markup, not a rendered page, so it cannot test
keyboard behaviour, focus visibility, reflow or computed colours. The verify
skill combines these results with its own review.
"""
import json
import re
import sys
from html.parser import HTMLParser

# SGDS form components whose visible label is set with the `label` attribute
SGDS_FORM = {"sgds-input", "sgds-select", "sgds-combo-box", "sgds-textarea", "sgds-datepicker",
             "sgds-checkbox-group", "sgds-radio-group", "sgds-quantity-toggle"}
HEX_RE = re.compile(r"#(?:[0-9a-fA-F]{3,4}){1,2}\b|rgba?\(")
AUTOCOMPLETE_HINTS = {"name", "email", "tel", "phone", "mobile", "address", "postal", "postcode"}


def _lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def contrast(fg, bg):
    def lum(h):
        h = h.lstrip("#")
        if len(h) == 3:
            h = "".join(ch * 2 for ch in h)
        r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
        return 0.2126 * _lin(r) + 0.7152 * _lin(g) + 0.0722 * _lin(b)
    l1, l2 = sorted((lum(fg), lum(bg)), reverse=True)
    return round((l1 + 0.05) / (l2 + 0.05), 2)


class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.findings = []
        self.html_lang = None
        self.title = ""
        self.in_title = False
        self.first_body_tag = None
        self.seen = set()
        self.ids = {}
        self.label_for = set()
        self.label_depth = 0
        self.headings = []
        self.in_style = False
        self.style_text = ""
        self.open_button = None
        self.open_link = None
        self.line = 0

    def add(self, rule, sev, msg, evidence=""):
        self.findings.append({"rule": rule, "severity": sev, "message": msg,
                              "line": self.getpos()[0], "evidence": evidence[:160]})

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.seen.add(tag)
        if tag == "html":
            self.html_lang = a.get("lang")
        if tag == "title":
            self.in_title = True
        if tag == "style":
            self.in_style = True
        if tag not in ("html", "head", "body", "meta", "link", "title", "script", "style", "noscript") \
                and self.first_body_tag is None and "head" in self.seen and tag not in ("base",):
            self.first_body_tag = tag
        if "id" in a:
            if a["id"] in self.ids:
                self.add("4.1.2/WR-1", "Major", f"Duplicate id '{a['id']}'")
            self.ids[a["id"]] = tag
        if "style" in a:
            self.add("S4.1", "Minor", f"Inline style on <{tag}> — use sgds: utility classes", a["style"])
            if HEX_RE.search(a["style"] or ""):
                self.add("S3.1", "Major", f"Hardcoded colour in inline style on <{tag}> — use SGDS tokens", a["style"])
        if tag == "img":
            if "alt" not in a:
                self.add("1.1.1/WP-1", "Critical", "<img> has no alt attribute", a.get("src", ""))
        if tag == "label":
            self.label_depth += 1
            if a.get("for"):
                self.label_for.add(a["for"])
        if tag in ("input", "select", "textarea") and a.get("type") not in ("hidden", "submit", "button", "reset"):
            named = a.get("aria-label") or a.get("aria-labelledby") or self.label_depth or a.get("title")
            if not named and a.get("id") not in self.label_for:
                # 'for' may come later; recorded and re-checked at end
                self.findings.append({"rule": "1.3.1/3.3.2", "severity": "Critical", "pending_id": a.get("id"),
                                      "message": f"<{tag}> may have no label", "line": self.getpos()[0],
                                      "evidence": str(a)[:160]})
            if tag == "input" and not a.get("autocomplete"):
                key = (a.get("name", "") + a.get("id", "") + a.get("type", "")).lower()
                if any(h in key for h in AUTOCOMPLETE_HINTS):
                    self.add("1.3.5/WP-10", "Major", "Personal-data input without autocomplete", str(a))
        if tag in SGDS_FORM and not (a.get("label") or a.get("aria-label") or a.get("arialabel")):
            self.add("1.3.1/3.3.2", "Critical", f"<{tag}> has no label attribute", str(a))
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.headings.append(int(tag[1]))
        if tag in ("button", "sgds-button", "sgds-icon-button"):
            self.open_button = {"tag": tag, "text": "", "aria": a.get("aria-label") or a.get("arialabel"),
                                "line": self.getpos()[0]}
        if tag in ("a", "sgds-link"):
            self.open_link = {"text": "", "aria": a.get("aria-label"), "line": self.getpos()[0]}
        if tag == "div" and ("onclick" in a) and not a.get("role"):
            self.add("2.1.1/WO-1", "Critical", "Clickable <div> without role/keyboard support — use <sgds-button> or <button>")
        if a.get("tabindex") and a["tabindex"].lstrip("-").isdigit() and int(a["tabindex"]) > 0:
            self.add("2.4.3/WO-9", "Major", f"Positive tabindex={a['tabindex']} breaks focus order")
        if tag == "button":
            self.add("S2.1", "Minor", "Native <button> — use <sgds-button> unless deliberately custom")

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "style":
            self.in_style = False
        if tag == "label":
            self.label_depth = max(0, self.label_depth - 1)
        if tag in ("button", "sgds-button", "sgds-icon-button") and self.open_button:
            b = self.open_button
            if not b["text"].strip() and not b["aria"]:
                self.findings.append({"rule": "4.1.2/WR-1", "severity": "Critical", "line": b["line"],
                                      "message": f"<{b['tag']}> has no accessible name", "evidence": ""})
            self.open_button = None
        if tag in ("a", "sgds-link") and self.open_link:
            t = self.open_link["text"].strip().lower()
            if t in ("click here", "here", "read more", "more", "link") and not self.open_link["aria"]:
                self.findings.append({"rule": "2.4.4/WO-10", "severity": "Minor", "line": self.open_link["line"],
                                      "message": f"Vague link text '{t}'", "evidence": ""})
            self.open_link = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_style:
            self.style_text += data
        if self.open_button:
            self.open_button["text"] += data
        if self.open_link:
            self.open_link["text"] += data

    def finish(self):
        kept = []
        for f in self.findings:
            pid = f.pop("pending_id", None)
            if f["message"].endswith("may have no label"):
                if pid and pid in self.label_for:
                    continue
                f["message"] = f["message"].replace("may have no label", "has no programmatic label")
            kept.append(f)
        self.findings = kept
        if not self.html_lang:
            self.add("3.1.1/WU-1", "Major", "<html> has no lang attribute")
        if not self.title.strip():
            self.add("2.4.2/WO-8", "Major", "Page has no <title>")
        if "sgds-masthead" not in self.seen:
            self.add("S1.1/TL-3", "Critical", "No <sgds-masthead> (Official Government Banner)")
        elif self.first_body_tag not in ("sgds-masthead", "div", "header"):
            self.add("S1.1/TL-3", "Major", f"First body element is <{self.first_body_tag}> — masthead must be topmost")
        if "sgds-mainnav" not in self.seen:
            self.add("S1.2/TL-2", "Major", "No <sgds-mainnav> with agency brand")
        if "sgds-footer" not in self.seen:
            self.add("S1.3/TL-4", "Critical", "No <sgds-footer>")
        if "main" not in self.seen:
            self.add("2.4.1/WO-7", "Major", "No <main> landmark")
        if self.headings:
            if self.headings.count(1) != 1:
                self.add("1.3.1/WP-6", "Minor", f"Expected exactly one <h1>, found {self.headings.count(1)}")
            for prev, cur in zip(self.headings, self.headings[1:]):
                if cur > prev + 1:
                    self.add("1.3.1/WP-6", "Minor", f"Heading level skips from h{prev} to h{cur}")
                    break
        else:
            self.add("1.3.1/WP-6", "Major", "No headings")
        for m in HEX_RE.finditer(self.style_text):
            ctx = self.style_text[max(0, m.start() - 40):m.end() + 10].replace("\n", " ")
            if "--sgds-" not in ctx.split(":")[0]:
                self.add("S3.1", "Major", "Hardcoded colour in <style> — use SGDS tokens", ctx)


def main(argv):
    if len(argv) == 4 and argv[1] == "--contrast":
        r = contrast(argv[2], argv[3])
        print(json.dumps({"ratio": r, "normal_text_AA": r >= 4.5, "large_text_AA": r >= 3, "non_text_AA": r >= 3}))
        return
    out = {}
    for path in argv[1:]:
        p = Audit()
        with open(path, encoding="utf-8") as fh:
            p.feed(fh.read())
        p.finish()
        out[path] = {"findings": p.findings, "count": len(p.findings),
                     "note": "Static markup checks only; keyboard, focus, reflow and computed contrast need a rendered page."}
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main(sys.argv)
