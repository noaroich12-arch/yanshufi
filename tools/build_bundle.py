"""build_bundle.py: מאחד את קבצי ה-JS וה-CSS של המשחק לכמה חבילות, כדי שהפתיחה הראשונה תהיה מהירה.
סיבה: בעמוד היו 201 קבצי JS ו-15 קבצי CSS שנטענים בזה אחר זה (216 בקשות), ובחיבור איטי המשחק לא נפתח זמן רב.
קבצי המקור (js/*.js, js/data/*.js, css/*.css) נשארים כמו שהם, ועורכים רק אותם.
אחרי כל עריכה בקובץ מקור מריצים:  python tools/build_bundle.py
הסדר והחלוקה נשמרים ב-tools/script-order.json. בעמוד יש סימונים <!--bundle-js:N--> ו-<!--bundle-css:N--> שמסמנים איפה החבילות.
audio/en/map.js (מיליון תווים, נוצר מחדש בכל הקלטה) נשאר קובץ נפרד ולא נכנס לחבילה."""
import hashlib, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PAGE = os.path.join(ROOT, "המסע של ינשופי.html")
ORDER = os.path.join(os.path.dirname(__file__), "script-order.json")
STANDALONE = {"audio/en/map.js"}      # קבצים שלא נכנסים לחבילה
CHUNK_BYTES = 700_000                 # גודל חבילה מקסימלי (כ-700 קילובייט)

def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()

def runs_from_page(html):
    """מוצא בעמוד המקורי (עם תגים בודדים) רצפים של תגי script ושל תגי stylesheet, ומחליף כל רצף בסימון."""
    js_runs, css_runs = [], []
    def js_sub(m):
        js_runs.append(re.findall(r'src="([^"]+)"', m.group(0)))
        return "<!--bundle-js:%d--><!--/bundle-js-->" % (len(js_runs) - 1)
    def css_sub(m):
        css_runs.append(re.findall(r'href="([^"]+)"', m.group(0)))
        return "<!--bundle-css:%d--><!--/bundle-css-->" % (len(css_runs) - 1)
    html = re.sub(r'(?:<script src="[^"]+"></script>\s*)+', js_sub, html)
    html = re.sub(r'(?:<link rel="stylesheet" href="[^"]+">\s*)+', css_sub, html)
    return html, js_runs, css_runs

def chunk(files):
    """מחלק רשימת קבצים לחבילות עוקבות (לפי הסדר) בגודל מוגבל. קובץ עצמאי נשאר לבד."""
    out, cur, size = [], [], 0
    for f in files:
        if f in STANDALONE:
            if cur: out.append(cur); cur, size = [], 0
            out.append([f]); continue
        n = os.path.getsize(os.path.join(ROOT, f))
        if cur and size + n > CHUNK_BYTES: out.append(cur); cur, size = [], 0
        cur.append(f); size += n
    if cur: out.append(cur)
    return out

def write_bundle(name, files, joiner):
    """כותב קובץ חבילה (עם כותרת לכל קובץ מקור) ומחזיר את הטקסט, לחישוב גרסה."""
    parts = ["/* %s: חבילה אוטומטית מ-tools/build_bundle.py. לא לערוך כאן, עורכים את קבצי המקור ומריצים שוב. */" % name]
    for f in files:
        parts.append("/* ---- %s ---- */\n%s" % (f, read(f).rstrip()))
    text = joiner.join(parts) + "\n"
    with open(os.path.join(ROOT, name), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    return text

def main():
    html = read("המסע של ינשופי.html")
    if os.path.exists(ORDER):
        with open(ORDER, encoding="utf-8") as f: order = json.load(f)
    else:
        html, js_runs, css_runs = runs_from_page(html)
        order = {"js_runs": js_runs, "css_runs": css_runs}
        with open(ORDER, "w", encoding="utf-8") as f: json.dump(order, f, ensure_ascii=False, indent=1)
    for old in os.listdir(os.path.join(ROOT, "js")):
        if re.match(r"bundle-\d+-\d+\.js$", old): os.remove(os.path.join(ROOT, "js", old))
    for old in os.listdir(os.path.join(ROOT, "css")):
        if re.match(r"bundle-\d+\.css$", old): os.remove(os.path.join(ROOT, "css", old))
    n_js = n_css = 0
    for i, files in enumerate(order["js_runs"]):
        tags = []
        for j, group in enumerate(chunk(files), 1):
            if group[0] in STANDALONE:
                v = hashlib.md5(open(os.path.join(ROOT, group[0]), "rb").read()).hexdigest()[:8]
                # defer: מפת ההקלטות (420 ק"ב דחוס) לא עוצרת את פתיחת המשחק. clipFile בודק typeof, ובינתיים הקול של הדפדפן
                tags.append('<script src="%s?v=%s" defer></script>' % (group[0], v)); n_js += 1; continue
            name = "js/bundle-%d-%d.js" % (i, j)
            text = write_bundle(name, group, "\n;\n")
            tags.append('<script src="%s?v=%s"></script>' % (name, hashlib.md5(text.encode("utf-8")).hexdigest()[:8])); n_js += 1
        html = re.sub(r"<!--bundle-js:%d-->.*?<!--/bundle-js-->" % i, lambda m: "<!--bundle-js:%d-->\n%s\n<!--/bundle-js-->" % (i, "\n".join(tags)), html, flags=re.S)
    for i, files in enumerate(order["css_runs"]):
        name = "css/bundle-%d.css" % i
        text = write_bundle(name, files, "\n")
        tag = '<link rel="stylesheet" href="%s?v=%s">' % (name, hashlib.md5(text.encode("utf-8")).hexdigest()[:8]); n_css += 1
        html = re.sub(r"<!--bundle-css:%d-->.*?<!--/bundle-css-->" % i, lambda m: "<!--bundle-css:%d-->\n%s\n<!--/bundle-css-->" % (i, tag), html, flags=re.S)
    with open(PAGE, "w", encoding="utf-8", newline="\n") as f: f.write(html)
    print("נבנו: %d תגי JS ו-%d תגי CSS בעמוד" % (n_js, n_css))

if __name__ == "__main__":
    sys.exit(main())
