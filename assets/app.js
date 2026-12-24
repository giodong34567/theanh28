// Dùng chung cho mọi trang bài học.
// Trang bài học khai báo: <body data-course="cpp" data-slug="cpp-chu-thich">
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const body = document.body;
  const root = body.dataset.root || "../"; // đường dẫn về thư mục gốc

  // ---------- Theme sáng/tối ----------
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  const themeBtn = $("#theme-btn");
  const themeLabel = () => {
    if (themeBtn) themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "Nền sáng" : "Nền tối";
  };
  themeLabel();
  themeBtn?.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
    themeLabel();
  });

  // ---------- Menu mobile ----------
  $("#menu-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    body.classList.toggle("sidebar-open");
  });
  document.addEventListener("click", (e) => {
    if (body.classList.contains("sidebar-open") && !e.target.closest(".sidebar")) {
      body.classList.remove("sidebar-open");
    }
  });

  const course = (window.COURSES || []).find((c) => c.id === body.dataset.course);
  const slug = body.dataset.slug;

  // ---------- Menu khóa học trên header ----------
  const nav = $("#nav");
  if (nav) {
    nav.innerHTML = (window.COURSES || [])
      .map((c) => {
        const first = c.chapters.flatMap((ch) => ch.lessons).find((l) => !l.draft);
        const href = body.dataset.course ? `${root}lessons/${first.slug}.html`
          : body.dataset.page === "roadmap" ? `index.html#course-${c.id}` : `#course-${c.id}`;
        const label = c.short || c.title.replace("Lập trình ", "");
        return `<a href="${href}"${c === course ? ' class="active"' : ""}>${label}</a>`;
      })
      .join("");
    const base = body.dataset.course ? root : "";
    const isRoadmap = body.dataset.page === "roadmap";
    nav.innerHTML += `<a href="${base}lo-trinh-c.html"${isRoadmap ? ' class="active"' : ""}>Lộ trình</a>`;
  }
  if (!course) return;

  // Danh sách phẳng các bài đã xuất bản (để tính bài trước / bài tiếp)
  const flat = [];
  course.chapters.forEach((ch) =>
    ch.lessons.forEach((l) => !l.draft && flat.push({ ...l, chapter: ch.title }))
  );
  const idx = flat.findIndex((l) => l.slug === slug);
  const current = flat[idx];

  // ---------- Sidebar ----------
  const sidebar = $("#sidebar");
  if (sidebar) {
    const html = course.chapters
      .map((ch) => {
        const isOpen = ch.lessons.some((l) => l.slug === slug);
        const items = ch.lessons
          .map((l) => {
            if (l.draft) return `<li><span class="draft">${l.title}</span></li>`;
            const cls = l.slug === slug ? ' class="current" aria-current="page"' : "";
            return `<li><a href="${root}lessons/${l.slug}.html"${cls}>${l.title}</a></li>`;
          })
          .join("");
        return `<div class="chapter${isOpen ? " open" : ""}">
          <button class="chapter-title">${ch.title}<span class="arrow">▶</span></button>
          <ul>${items}</ul></div>`;
      })
      .join("");
    sidebar.innerHTML = `<h3>${course.title}</h3>${html}`;
    $$(".chapter-title", sidebar).forEach((btn) =>
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"))
    );
    $(".current", sidebar)?.scrollIntoView({ block: "center" });
  }

  // ---------- Breadcrumb ----------
  const bc = $("#breadcrumb");
  if (bc && current) {
    bc.innerHTML = `<a href="${root}index.html">Trang chủ</a> › ${course.title} › ${current.chapter}`;
  }

  // ---------- Bài trước / bài tiếp ----------
  const pager = $("#pager");
  if (pager && idx >= 0) {
    const prev = flat[idx - 1];
    const next = flat[idx + 1];
    const link = (l, dir) =>
      l
        ? `<a class="${dir}" href="${root}lessons/${l.slug}.html"><small>${dir === "prev" ? "← Bài trước" : "Bài tiếp →"}</small><b>${l.title}</b></a>`
        : `<div class="empty"></div>`;
    pager.innerHTML = link(prev, "prev") + link(next, "next");
  }

  // ---------- Khối code: tiêu đề + nút copy ----------
  $$(".article pre > code").forEach((code) => {
    const pre = code.parentElement;
    const lang = (code.className.match(/language-(\w+)/) || [])[1] || "code";
    const wrap = document.createElement("div");
    wrap.className = "code-block";
    wrap.innerHTML = `<div class="code-head"><span>${({ c: "C", cpp: "C++", bash: "Terminal", text: "" })[lang] ?? lang}</span><button class="copy-btn">Sao chép</button></div>`;
    pre.replaceWith(wrap);
    wrap.appendChild(pre);
    $(".copy-btn", wrap).addEventListener("click", async (e) => {
      await navigator.clipboard.writeText(code.innerText);
      e.target.textContent = "Đã chép";
      setTimeout(() => (e.target.textContent = "Sao chép"), 1500);
    });
  });
  if (window.hljs) window.hljs.highlightAll();

  // ---------- Mục lục tự động từ các thẻ h2 ----------
  const heads = $$(".article h2");
  heads.forEach((h, i) => (h.id ||= "muc-" + (i + 1)));
  const items = heads.map((h) => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join("");
  const inline = $("#toc-inline");
  if (inline && heads.length) inline.innerHTML = `<strong>Nội dung bài học</strong><ul>${items}</ul>`;
  const toc = $("#toc");
  if (toc && heads.length) {
    toc.innerHTML = `<h4>Trong bài này</h4>` + heads.map((h) => `<a href="#${h.id}">${h.textContent}</a>`).join("");
    const links = $$("a", toc);
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((a) => a.classList.toggle("active", a.hash === "#" + en.target.id));
          }
        }),
      { rootMargin: "-80px 0px -70% 0px" }
    );
    heads.forEach((h) => obs.observe(h));
  }

  // ---------- Tìm kiếm bài học (theo tiêu đề) ----------
  const search = $("#search");
  search?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const q = search.value.trim().toLowerCase();
    const hit = flat.find((l) => l.title.toLowerCase().includes(q));
    if (hit) location.href = `${root}lessons/${hit.slug}.html`;
  });
})();
