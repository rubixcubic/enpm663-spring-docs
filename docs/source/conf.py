import os, sys
from datetime import date

project = "ENPM663 Spring 2027"
author = "Z. Kootbally"
copyright = f"{date.today().year}, {author}"
release = "v0.4.33"

extensions = [
    "myst_parser",
    "sphinx.ext.autosummary",
    "sphinxcontrib.mermaid",
    "sphinx_autodoc_typehints",
    "sphinx_copybutton",
    "sphinx.ext.autodoc",
    "sphinx.ext.napoleon",
    "sphinx.ext.intersphinx",
    "sphinx_design",
    "sphinx_proof",
    "sphinx.ext.todo",
    "sphinx.ext.mathjax",
    "sphinx.ext.viewcode",
]

plantuml = "https://www.plantuml.com/plantuml/png/"
plantuml_output_format = "png"

# Prerender options for better performance
katex_prerender = True

intersphinx_mapping = {
    "python": ("https://docs.python.org/3", None),
}
proof_numbered = {
    "theorem": True,
    "lemma": True,
    "algorithm": True,
    "example": False,
}

todo_include_todos = True

templates_path = ["_templates"]
# ---------------------------------------------------------------------------
# What is published.
#
# The group projects, the final demo and the skills package page are
# published (user decision, 2026-10-12).
#
# Since 2026-12-20 (v0.4.30) no lecture is published as documentation pages:
# each lecture is offered as an animated slide deck, linked from
# lectures/index.rst (the decks are in _static/decks). Lecture 1's deck is
# out. The glossary shows only what is published (PUBLISHED_LECTURES in
# claude-spring2027/ENPM663/rtd/glossary_build.py).
#
# Since 2026-12-25 (v0.4.33) a lecture whose deck is posted also has its
# exercises, its self-check quiz and its code page published, as on the
# ENPM605 site. Its lecture, references and index pages stay hidden. A
# lecture with no deck in _static/decks stays hidden as a whole folder.
# The source files stay on disk.
# ---------------------------------------------------------------------------
LECTURES = list(range(1, 14))
HIDDEN_LECTURE_PAGES = ("index", "lecture", "references")
_SRC = os.path.dirname(os.path.abspath(__file__))
POSTED_LECTURES = [
    n
    for n in LECTURES
    if os.path.isfile(os.path.join(_SRC, "_static", "decks", f"L{n}_interactive.html"))
]

exclude_patterns = [
    f"lectures/lecture{n}/**" for n in LECTURES if n not in POSTED_LECTURES
]
exclude_patterns += [
    f"lectures/lecture{n}/l{n}_{page}.rst"
    for n in POSTED_LECTURES
    for page in HIDDEN_LECTURE_PAGES
]

# GP1 to GP4 are held back until they are posted. Remove an entry here
# (and restore its toctree line in assignments/index.rst) to publish it.
HIDDEN_GPS = []
exclude_patterns += [f"assignments/gp{n}.rst" for n in HIDDEN_GPS]

# The final demo page is held back with the GPs until its specification is
# posted (Week 12). To publish it, delete this line and restore its toctree
# line and its link in assignments/index.rst.
HIDE_FINAL_DEMO = False
if HIDE_FINAL_DEMO:
    exclude_patterns += ["assignments/final_demo.rst"]

# Set to True to hold back the Course Skills Package page (it is published,
# and describes v0.2.0). Hiding it also needs its toctree entry in
# ariac/ariac.rst removed.
HIDE_SKILLS_PAGE = False
if HIDE_SKILLS_PAGE:
    exclude_patterns += ["ariac/skills.rst"]

# ---------------------------------------------------------------------------
# PyData Sphinx Theme
# ---------------------------------------------------------------------------
html_theme = "pydata_sphinx_theme"

html_theme_options = {
    # Logo (place files in _static/images/)
    "logo": {
        # No text: the logo already says ENPM663, and both linked to the home page.
        "alt_text": "ENPM663 Spring 2027, home",
        "image_light": "_static/images/enpm663_logo_light.svg",
        "image_dark": "_static/images/enpm663_logo_dark.svg",
    },
    # Header / navbar icon links
    "icon_links": [
        {
            "name": "GitHub",
            "url": "https://github.com/rubixcubic/enpm663-spring-docs",
            "icon": "fa-brands fa-github",
            "type": "fontawesome",
        },
    ],
    "back_to_top_button": True,
    # Light/dark mode toggle
    "navbar_end": ["theme-switcher", "navbar-icon-links"],
    # Navigation
    "header_links_before_dropdown": 7,
    "navigation_depth": 3,
    "show_nav_level": 1,
    "show_toc_level": 1,
    "show_prev_next": True,
    # Footer
    "footer_start": ["copyright"],
    "footer_end": ["theme-version"],
    # Syntax highlighting for light and dark modes
    "pygments_light_style": "igor",
    "pygments_dark_style": "nord",
}

# Edit on GitHub button
html_context = {
    "github_user": "rubixcubic",
    "github_repo": "enpm663-spring-docs",
    "github_version": "main",
    "doc_path": "docs/source",
    "default_mode": "dark",
}

# ---------------------------------------------------------------------------
# Left bar of the Lectures pages: one row per lecture, with its deck, its
# exercises and its quiz (_templates/lecture-links.html), as on the ENPM605
# site. A row links what is published: the deck in _static/decks, and the
# exercises and quiz pages of a lecture whose deck is posted. Posting a deck
# needs no change here.
# ---------------------------------------------------------------------------
def _lecture_links():
    rows = []
    for n in LECTURES:
        posted = n in POSTED_LECTURES
        row = {"n": n, "deck": f"_static/decks/L{n}_interactive.html" if posted else ""}
        for page in ("exercises", "quiz"):
            doc = f"lectures/lecture{n}/l{n}_{page}"
            on_disk = os.path.isfile(os.path.join(_SRC, f"{doc}.rst"))
            row[page] = doc if posted and on_disk else ""
        rows.append(row)
    return rows


html_context["lecture_links"] = _lecture_links()
html_sidebars = {"lectures/**": ["lecture-links"]}

numfig = True
numfig_format = {
    "pseudocode": "Algorithm %s",
}

html_static_path = ["_static"]
master_doc = "index"

html_css_files = [
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css", "my.css"
]

# sidebar-persist.js loads without `defer` so the stored sidebar state is
# applied before the first paint (same as ENPM702 and ENPM818Z).
html_js_files = [
    ("sidebar-persist.js", {"defer": None}),
    # Shape of the Read the Docs version menu; see the file's header.
    ("flyout-style.js", {"defer": "defer"}),
]


# ---------------------------------------------------------------------------
# A lecture's page is its deck (2026-12-25, as on the ENPM605 site). The
# lecture pages are hidden above, so lectures/lectureN/lN_lecture.html would
# not exist, and the Canvas weeks link it. After the build, this hook writes
# that page for each of the 13 lectures:
#   - the deck is posted: the page opens the deck at once;
#   - the deck is not posted yet: the page says so and links the schedule.
# A new deck needs no change here: copy it to _static/decks and build.
# ---------------------------------------------------------------------------
_OPEN_DECK = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>ENPM663 Lecture {n}: the deck</title>
<meta http-equiv="refresh" content="0; url={url}">
<link rel="canonical" href="{url}">
<script>location.replace("{url}");</script>
</head><body>
<p><a href="{url}">Open the deck of Lecture {n}</a></p>
</body></html>
"""
_NOT_POSTED = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ENPM663 Lecture {n}: not posted yet</title>
<style>body{{font:18px/1.5 system-ui,sans-serif;max-width:40em;margin:15vh auto;padding:0 1em}}</style>
</head><body>
<h1>Lecture {n}</h1>
<p>The deck of Lecture {n} is not posted yet. It is posted when its lecture is given.</p>
<p><a href="../index.html">Back to the schedule of lectures</a></p>
</body></html>
"""


def _write_lecture_pages(app, exception):
    if exception is not None or app.builder.format != "html":
        return
    from pathlib import Path

    for n in LECTURES:
        page = Path(app.outdir) / "lectures" / f"lecture{n}" / f"l{n}_lecture.html"
        page.parent.mkdir(parents=True, exist_ok=True)
        if n in POSTED_LECTURES:
            url = f"../../_static/decks/L{n}_interactive.html"
            page.write_text(_OPEN_DECK.format(n=n, url=url))
        else:
            page.write_text(_NOT_POSTED.format(n=n))


def setup(app):
    app.connect("build-finished", _write_lecture_pages)
