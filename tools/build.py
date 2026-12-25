#!/usr/bin/env python3
"""Chuyển bài học Markdown (content/<khóa>/*.md) thành trang HTML trong lessons/.

Chạy:   python3 tools/build.py            # build tất cả
        python3 tools/build.py --check    # build + biên dịch & chạy thử code C, so với OUTPUT

Cú pháp bài viết (xem README.md):
  ---                       front matter: title, date (tùy chọn)
  ## Tiêu đề mục            -> vào mục lục
  ```c                      code được kiểm tra (biên dịch, chạy, so với ```output ngay sau)
  ```c norun                chỉ biên dịch (vd: dùng rand, chờ nhập vô hạn)
  ```c snippet              đoạn code lẻ, không kiểm tra
  ```input / ```output      khối INPUT / OUTPUT
  :::note|tip|warn Tiêu đề  hộp lưu ý ... :::
  :::exercise Đề bài        bài tập; bên trong có thể có :::solution ... :::
  [[Ctrl]]                  phím bấm
"""
import html, os, re, subprocess, sys, tempfile, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
OUT = ROOT / "lessons"
LANG_LABEL = {"c": "C", "cpp": "C++", "text": "Text", "bash": "Terminal"}


# ---------------- inline ----------------
def inline(s):
    codes = []

    def keep(m):
        codes.append("<code>" + html.escape(m.group(1)) + "</code>")
        return f"\x00{len(codes) - 1}\x00"

    s = re.sub(r"`([^`]+)`", keep, s)
    s = html.escape(s, quote=False)
    s = re.sub(r"\[\[(.+?)\]\]", r"<kbd>\1</kbd>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], s)


# ---------------- block ----------------
class Ctx:
    def __init__(self, name):
        self.name = name
        self.programs = []  # [code, input, expected_output, mode, sample, tests]
        self.sample = {"input": "", "output": None}  # INPUT/OUTPUT mẫu của đề bài gần nhất


def parse(lines, ctx):
    out, i = [], 0
    pending = None  # chương trình C gần nhất chờ input/output

    def flush_para(buf):
        if buf:
            out.append("<p>" + inline(" ".join(x.strip() for x in buf)) + "</p>")

    para = []
    while i < len(lines):
        line = lines[i]
        st = line.strip()

        if st.startswith("```"):
            flush_para(para); para = []
            info = st[3:].split()
            lang = info[0] if info else "text"
            mode = info[1] if len(info) > 1 else "run"
            j = i + 1
            body = []
            while j < len(lines) and not lines[j].strip().startswith("```"):
                body.append(lines[j]); j += 1
            code = "\n".join(body)
            i = j + 1
            if lang == "test":
                # test ẩn cho chương trình C gần nhất: dòng input, "---", dòng output mong đợi
                if ctx.programs:
                    inp_t, _, out_t = code.partition("\n---\n")
                    ctx.programs[-1][5].append((inp_t, out_t))
                continue
            if lang in ("output", "input"):
                label = "OUTPUT" if lang == "output" else "INPUT"
                if mode == "sample":
                    label += " (ví dụ, mỗi lần chạy có thể khác)"
                out.append(f'<div class="output {lang}"><div class="output-label">{label}</div>'
                           f"<pre>{html.escape(code)}</pre></div>")
                if pending is None:
                    ctx.sample[lang] = code
                if pending is not None:
                    key = 1 if lang == "input" else 2
                    pending[key] = code
                    if lang == "output":
                        pending = None
                continue
            out.append(f'<pre><code class="language-{lang}">{html.escape(code)}</code></pre>')
            if lang == "c" and mode != "snippet":
                pending = [code, "", None, mode, ctx.sample, []]
                ctx.programs.append(pending)
            else:
                pending = None
            continue

        if st.startswith(":::") and len(st) > 3:
            flush_para(para); para = []
            m = re.match(r":::(\w+)\s*(.*)", st)
            kind, title = m.group(1), m.group(2)
            depth, j, body = 1, i + 1, []
            while j < len(lines):
                s2 = lines[j].strip()
                if re.match(r":::\w", s2):
                    depth += 1
                elif s2 == ":::":
                    depth -= 1
                    if depth == 0:
                        break
                body.append(lines[j]); j += 1
            if kind == "exercise":
                ctx.sample = {"input": "", "output": None}
            inner = parse(body, ctx)
            i = j + 1
            if kind == "exercise":
                t = re.sub(r"\[(Dễ|Trung bình|Khó)\]",
                           lambda m: f'<span class="level lv-{ {"Dễ": 1, "Trung bình": 2, "Khó": 3}[m.group(1)] }">{m.group(1)}</span>',
                           inline(title))
                out.append(f'<div class="exercise"><b>{t}</b>{inner}</div>')
            elif kind == "solution":
                out.append(f'<details><summary>{inline(title) or "Xem lời giải"}</summary>{inner}</details>')
            else:
                cls = "" if kind == "note" else " " + kind
                title = title or {"note": "Lưu ý", "tip": "Mẹo", "warn": "Cảnh báo"}.get(kind, "")
                t = f'<div class="callout-title">{inline(title)}</div>' if title else ""
                out.append(f'<div class="callout{cls}">{t}{inner}</div>')
            continue

        if st.startswith("#"):
            flush_para(para); para = []
            lvl = len(st) - len(st.lstrip("#"))
            out.append(f"<h{lvl}>{inline(st[lvl:].strip())}</h{lvl}>")
            i += 1; continue

        if re.match(r"^([-*]|\d+\.)\s", st):
            flush_para(para); para = []
            ordered = st[0].isdigit()
            items = []
            while i < len(lines) and re.match(r"^([-*]|\d+\.)\s", lines[i].strip()):
                items.append(re.sub(r"^([-*]|\d+\.)\s+", "", lines[i].strip()))
                i += 1
                while i < len(lines) and lines[i].startswith("  ") and lines[i].strip() \
                        and not re.match(r"^([-*]|\d+\.)\s", lines[i].strip()):
                    items[-1] += " " + lines[i].strip(); i += 1
            tag = "ol" if ordered else "ul"
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue

        if st.startswith("|"):
            flush_para(para); para = []
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append([c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", lines[i].strip().strip("|"))]); i += 1
            head, rest = rows[0], [r for r in rows[1:] if not re.match(r"^[-: ]+$", "".join(r))]
            t = "<table><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr>"
            t += "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rest)
            out.append(t + "</table>")
            continue

        if not st:
            flush_para(para); para = []
            i += 1; continue

        para.append(line); i += 1

    flush_para(para)
    return "\n".join(out)


PAGE = """<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title} | TheAnh28</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Serif:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/style.css" />
</head>
<!-- File này được sinh tự động từ content/{course}/{slug}.md. Sửa file .md rồi chạy: python3 tools/build.py -->
<body data-course="{course}" data-slug="{slug}">
  <header class="header">
    <button class="icon-btn menu-btn" id="menu-btn" aria-label="Menu">☰</button>
    <a class="logo" href="../index.html">TheAnh<span>28</span></a>
    <nav class="nav" id="nav"></nav>
    <div class="header-right">
      <input class="search" id="search" placeholder="Tìm bài học... (Enter)" />
      <button class="icon-btn" id="theme-btn" aria-label="Đổi giao diện">Nền tối</button>
    </div>
  </header>

  <div class="layout">
    <aside class="sidebar" id="sidebar"></aside>

    <main class="article">
      <div class="breadcrumb" id="breadcrumb"></div>
      <h1>{title}</h1>
      <div class="meta"><span>{minutes} phút đọc</span><span>{date}</span></div>
{intro}
      <div class="toc-inline" id="toc-inline"></div>
{body}
      <nav class="pager" id="pager"></nav>
    </main>

    <aside class="toc" id="toc"></aside>
  </div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
  <script src="../assets/lessons.js"></script>
  <script src="../assets/app.js"></script>
</body>
</html>
"""


def build_file(path, course):
    text = path.read_text(encoding="utf-8")
    meta = {}
    if text.startswith("---"):
        _, fm, text = text.split("---", 2)
        for ln in fm.strip().splitlines():
            k, _, v = ln.partition(":")
            meta[k.strip()] = v.strip().strip('"')
    lines = text.strip("\n").splitlines()
    # đoạn mở đầu = các dòng trước tiêu đề ## đầu tiên
    cut = next((k for k, l in enumerate(lines) if l.startswith("## ")), len(lines))
    ctx = Ctx(path.name)
    intro = parse(lines[:cut], ctx)
    body = parse(lines[cut:], ctx)
    words = len(re.sub(r"<[^>]+>", " ", intro + body).split())
    page = PAGE.format(
        title=html.escape(meta.get("title", path.stem)), course=course, slug=path.stem,
        minutes=max(3, round(words / 180)), date=meta.get("date", "24/12/2026"),
        intro=intro, body=body,
    )
    (OUT / f"{path.stem}.html").write_text(page, encoding="utf-8")
    return ctx


def norm(s):
    return "\n".join(l.rstrip() for l in s.strip("\n").splitlines()).strip()


def check(ctx):
    errors = []
    with tempfile.TemporaryDirectory() as d:
        for n, (code, inp, expected, mode, sample, tests) in enumerate(ctx.programs, 1):
            src, exe = os.path.join(d, f"p{n}.c"), os.path.join(d, f"p{n}")
            pathlib.Path(src).write_text(code, encoding="utf-8")
            r = subprocess.run(["gcc", "-std=c11", "-Wall", "-o", exe, src, "-lm"],
                               capture_output=True, text=True)
            if r.returncode != 0:
                errors.append(f"[{ctx.name} #{n}] lỗi biên dịch:\n{r.stderr}")
                continue
            if expected is None and sample["output"] is not None:
                inp, expected = sample["input"], sample["output"]   # lời giải: chạy với ví dụ của đề
            cases = ([(inp, expected)] if expected is not None else []) + tests
            if mode == "norun":
                continue
            for k, (ci, co) in enumerate(cases):
                tag = f"[{ctx.name} #{n}" + (f" test {k}]" if k else "]")
                try:
                    r = subprocess.run([exe], input=ci + "\n", capture_output=True, text=True,
                                       timeout=5, cwd=d)
                except subprocess.TimeoutExpired:
                    errors.append(f"{tag} chạy quá thời gian"); continue
                if norm(r.stdout) != norm(co):
                    errors.append(f"{tag} OUTPUT sai\n--- input:\n{ci}\n--- mong đợi:\n{co}\n--- thực tế:\n{r.stdout}")
    return errors


def main():
    do_check = "--check" in sys.argv
    registry = (ROOT / "assets" / "lessons.js").read_text(encoding="utf-8")
    all_errors, count, programs = [], 0, 0
    for course_dir in sorted(p for p in CONTENT.iterdir() if p.is_dir()):
        for md in sorted(course_dir.glob("*.md")):
            ctx = build_file(md, course_dir.name)
            count += 1
            if f'"{md.stem}"' not in registry:
                print(f"⚠  {md.stem} chưa được khai báo trong assets/lessons.js")
            if do_check:
                programs += len(ctx.programs)
                all_errors += check(ctx)
    print(f"Đã build {count} bài.")
    if do_check:
        print(f"Đã kiểm tra {programs} chương trình C.")
        for e in all_errors:
            print("\n" + e)
        if all_errors:
            print(f"\n✗ {len(all_errors)} lỗi"); sys.exit(1)
        print("✓ Tất cả code chạy đúng OUTPUT")


if __name__ == "__main__":
    main()
