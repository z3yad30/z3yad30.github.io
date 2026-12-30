/* ═══════════════════════════════════════════════════════════
   Zeyad Refaey — portfolio · theme three
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const PROJECTS = [
    {
      key: "decision-mirror",
      title: "Decision-Mirror",
      tag: "Graduation project · Team lead",
      desc: "People tell it how they made past decisions; an LLM extracts evidence for six behavioural traits, and a deterministic scoring engine turns that into a profile that advises on the next decision. Four LLM roles, versioned prompts, and a hard line between what the model extracts and what the code decides.",
      tech: ["FastAPI", "React · TS", "SQLite", "LLM gateway", "pytest"],
      metrics: [["6", "traits scored"], ["10", "engineers"], ["1,384", "tests green"]],
      repo: "https://github.com/z3yad30/Decision-Mirror"
    },
    {
      key: "california",
      title: "California Electricity Demand",
      tag: "Data engineering",
      desc: "An hourly demand pipeline end to end: PostgreSQL star schema, Kestra orchestration in Docker, a promotion gate that only ships a retrained model if it beats the incumbent, and Power BI on top.",
      tech: ["PostgreSQL", "Kestra", "Docker", "Power BI"],
      metrics: [["5.6%", "holdout MAPE"], ["0.83", "R²"], ["24,424", "hours modelled"]],
      repo: "https://github.com/z3yad30/DE_Project"
    },
    {
      key: "bankmarketing",
      title: "Bank Marketing Deposit Analysis",
      tag: "Data analytics · Project lead",
      desc: "A six-person analytics delivery: 41,176 cleaned records, logistic regression for the targeting score, and a Power BI dashboard, shipped as a 17-page report and a 12-slide deck.",
      tech: ["Python", "scikit-learn", "Power BI"],
      metrics: [["0.80", "ROC-AUC"], ["3.22×", "lift, top 20%"]],
      repo: "https://github.com/z3yad30/bank-marketing-project"
    },
    {
      key: "contractqa",
      title: "Smart Contract Q&A",
      tag: "LLM · RAG",
      desc: "Retrieval-augmented answers over legal PDFs: semantic search with citations, clause summarisation, and a Gradio interface non-technical people can actually use.",
      tech: ["LangChain", "Chroma", "OpenRouter", "Gradio"],
      metrics: [],
      repo: "https://github.com/z3yad30/Contract-Summary-Q-A-Assistant"
    },
    {
      key: "segmentation",
      title: "Bank Customer Segmentation",
      tag: "Segmentation · Streamlit",
      desc: "45,000 bank customers grouped into five segments with K-Means and PCA, shipped as a Streamlit app where a marketing team can pick a segment and see exactly who is in it.",
      tech: ["K-Means", "PCA", "Streamlit", "Plotly"],
      metrics: [["45k", "customers"], ["5", "segments"]],
      repo: "https://github.com/z3yad30/bank-customer-segmentation-clustering"
    },
    {
      key: "roberta",
      title: "RoBERTa Sentiment API",
      tag: "NLP · Deployment",
      desc: "A fine-tuned RoBERTa served behind FastAPI with batch predictions and confidence scores, plus a small dashboard for watching it work.",
      tech: ["PyTorch", "Transformers", "FastAPI"],
      metrics: [["93%", "IMDB accuracy"]],
      repo: "https://github.com/z3yad30/roberta-large-sentiment-imdb"
    },
    {
      key: "videomind",
      title: "VideoMind",
      tag: "LLM · RAG · Full stack",
      desc: "Upload a video or an authorised YouTube link and ask it questions: local transcription, per-video vector index, timestamped summaries, and voice answers, with ownership checks per account.",
      tech: ["FastAPI", "faster-whisper", "ChromaDB", "Groq"],
      metrics: [],
      repo: "https://github.com/z3yad30/VideoMind"
    },
    {
      key: "creativa",
      title: "Down Syndrome Support Assistant",
      tag: "Hackathon · RAG",
      desc: "A grounded assistant for caregivers: question routing into case-specific flows, evidence retrieval from a curated PDF library, and answers that stay inside the literature. Built at Creativa.",
      tech: ["LangChain", "Chroma", "Groq"],
      metrics: [],
      repo: "https://github.com/z3yad30/creativa_hckathon"
    },
    {
      key: "fakejob",
      title: "Fake Job Posting Detection",
      tag: "NLP · Classification",
      desc: "Flags fraudulent listings from text and metadata: TF-IDF plus engineered red-flag features (missing logo, vague salary, urgency language), with a Streamlit app for single and bulk checks.",
      tech: ["scikit-learn", "XGBoost", "Streamlit"],
      metrics: [],
      repo: "https://github.com/z3yad30/fake_job_detection"
    },
    {
      key: "sdat",
      title: "Indoor Floor-Plan GIS",
      tag: "Spatial data · GIS",
      desc: "A georeferenced campus floor plan turned into an interactive map: CRS setup, vector operations on rooms and corridors, raster handling and a 33-page technical report.",
      tech: ["GeoPandas", "Rasterio", "Python"],
      metrics: [["33", "page report"]],
      repo: "https://github.com/z3yad30/SDAT_Project"
    },
    {
      key: "worldcup",
      title: "World Cup 2022 Dashboard",
      tag: "Analytics · Web app",
      desc: "Every match of the tournament in one place: event timelines, group standings, knockout progression and per-fixture analysis pages.",
      tech: ["Python", "Flask", "JavaScript"],
      metrics: [],
      repo: "https://github.com/z3yad30/sport_analysis"
    },
    {
      key: "orva",
      title: "ORVA — roadside assistance",
      tag: "Web · Node",
      desc: "Connects stranded drivers with mechanics: separate user, mechanic and admin dashboards, request lifecycle, admin approval, ratings, and photo uploads.",
      tech: ["Node.js", "Express", "JavaScript"],
      metrics: [],
      repo: "https://github.com/z3yad30/ORVA-OnRoad-Vehicle-Assistance"
    },
    {
      key: "cpusched",
      title: "CPU Scheduling Visualiser",
      tag: "Systems · Visualiser",
      desc: "Compares HPF, FCFS, Round Robin and SRTF on generated workloads, with waiting and turnaround times, bar charts and interactive Gantt timelines. Runs in the browser with no build step.",
      tech: ["JavaScript", "Canvas", "Algorithms"],
      metrics: [],
      repo: "https://github.com/z3yad30/OS-Process-Scheduler"
    },
    {
      key: "salesdw",
      title: "Sales Data Warehouse",
      tag: "Data warehouse · ETL",
      desc: "AdventureWorks sales moved into a star-schema warehouse with SSIS packages, then modelled for reporting in Power BI and Tableau.",
      tech: ["SQL Server", "SSIS", "Star schema"],
      metrics: [],
      repo: "https://github.com/z3yad30/Sales-Data-Warehouse-ETL-Pipeline"
    },
    {
      key: "ridebooking",
      title: "Ride Booking Dashboard",
      tag: "BI · Dashboard",
      desc: "A Power BI build over ride-booking data: cleaning and transformation, DAX measures for cancellations, completion and revenue, and a dashboard built around the questions operations actually asks.",
      tech: ["Power BI", "DAX", "Power Query"],
      metrics: [],
      repo: "https://github.com/z3yad30/Ride-Booking-Analytics-Dashboard-Power-BI-"
    },
    {
      key: "spending",
      title: "Customer Spending Prediction",
      tag: "Regression · Tabular",
      desc: "An XGBoost regressor that predicts how much a customer will spend from demographics, income, education and occupation, evaluated on R², MAE and MSE.",
      tech: ["XGBoost", "pandas", "scikit-learn"],
      metrics: [],
      repo: "https://github.com/z3yad30/customer-spending-prediction-xgboost"
    },
    {
      key: "loadprediction",
      title: "Electricity Load Prediction",
      tag: "Forecasting · ML",
      desc: "Regression models that forecast electricity load from historical consumption and price data, with the charts a household or a small operator would actually read.",
      tech: ["scikit-learn", "pandas", "Matplotlib"],
      metrics: [],
      repo: "https://github.com/z3yad30/Electricity_Bill_Prediction"
    },
    {
      key: "resnet",
      title: "Transfer Learning with ResNet-50",
      tag: "Computer vision",
      desc: "A frozen ImageNet ResNet-50 with a custom head, retrained on a digit-classification task: why reuse beats training a deep CNN from scratch on a small dataset.",
      tech: ["PyTorch", "ResNet-50", "Transfer learning"],
      metrics: [],
      repo: "https://github.com/z3yad30/transfer-learning-resnet50-mnist"
    }
  ];

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, "0");
  const artUrl = (key) => "images/projects/hero-" + key + ".jpg";
  const artUrlSm = (key) => "images/projects/hero-" + key + "-900.jpg";
  const posterUrl = (key) => "images/projects/poster-" + key + ".jpg";
  const posterUrlSm = (key) => "images/projects/poster-" + key + "-320.jpg";

  /* ── year ─────────────────────────────────────────────── */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── scroll progress + topbar ─────────────────────────── */
  const bar = $("#scroll-bar");
  const topbar = $("#topbar");
  const portrait = $(".hero-portrait");
  const heroCopy = $(".hero-copy");
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
    if (topbar) topbar.classList.toggle("is-stuck", (h.scrollTop || 0) > 24);
    if (heroCopy) {
      const y = h.scrollTop || 0;
      heroCopy.style.opacity = String(Math.max(0, 1 - y / 520));
      heroCopy.style.transform = "translate3d(0," + (y * 0.06).toFixed(1) + "px,0)";
    }
    if (portrait) {
      const y = Math.min(70, (h.scrollTop || 0) * 0.08);
      portrait.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
    }
    paintStatement();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── reveal on scroll ─────────────────────────────────── */
  const revealTargets = $$(".hero-copy > *, .hero-portrait, .reel-copy > *, .section-head, .about-grid > *, .tl-item, .side-cards > *, .stack-grid, .contact-inner > *");
  revealTargets.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ── count up ─────────────────────────────────────────── */
  const counters = $$("[data-count]");
  function animateCount(el) {
    const target = Number(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(target * eased);
      el.textContent = (suffix ? val : val.toLocaleString("en-US")) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCount(e.target);
            cio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ── about statement scroll highlight ─────────────────── */
  const statement = $("#statement");
  function paintStatement() {
    if (!statement) return;
    const r = statement.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const p = Math.min(1, Math.max(0, (vh * 0.86 - r.top) / (r.height + vh * 0.34)));
    statement.style.setProperty("--p", (p * 100).toFixed(1));
  }

  /* ── projects reel ────────────────────────────────────── */
  const track = $("#rail-track");
  const artA = $("#art-a");
  const artB = $("#art-b");
  const elNum = $("#reel-num");
  const elTotal = $("#reel-total");
  const elTag = $("#reel-tag");
  const elTitle = $("#reel-title");
  const elDesc = $("#reel-desc");
  const elMetrics = $("#reel-metrics");
  const elTech = $("#reel-tech");
  const elRepo = $("#reel-repo");
  const railBar = $("#rail-bar");
  const railCount = $("#rail-count");

  let current = 0;
  let frontIsA = true;
  const posters = [];

  function buildRail() {
    if (!track) return;
    PROJECTS.forEach((p, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "poster";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.setAttribute("aria-label", p.title + " — " + p.tag);
      btn.dataset.index = String(i);
      btn.innerHTML =
        '<img src="' + posterUrlSm(p.key) + '" srcset="' + posterUrlSm(p.key) + ' 320w, ' + posterUrl(p.key) + ' 520w" ' +
        'sizes="(max-width: 760px) 104px, 132px" alt="' + p.title + ' key art" loading="lazy" decoding="async" width="148" height="222">' +
        '<span class="poster-num">' + pad2(i + 1) + "</span>" +
        '<span class="poster-name">' + p.title + "</span>";
      btn.addEventListener("click", () => {
        if (track.classList.contains("was-dragging")) return;
        select(i);
      });
      track.appendChild(btn);
      posters.push(btn);
    });
    if (elTotal) elTotal.textContent = String(PROJECTS.length);
    if (railCount) railCount.textContent = String(PROJECTS.length);
  }

  let artToken = 0;
  function setArt(key) {
    const incoming = frontIsA ? artB : artA;
    const outgoing = frontIsA ? artA : artB;
    if (!incoming || !outgoing) return;
    const img = incoming.querySelector("img");
    const token = ++artToken;
    const show = () => {
      if (token !== artToken) return;
      incoming.classList.add("is-on");
      outgoing.classList.remove("is-on");
      frontIsA = !frontIsA;
    };
    incoming.classList.remove("is-on");
    img.onload = show;
    img.srcset = artUrlSm(key) + " 900w, " + artUrl(key) + " 1600w";
    img.sizes = "100vw";
    img.src = artUrl(key);
    if (img.complete && img.naturalWidth) show();
  }

  function preload(i) {
    [i - 1, i + 1, i + 2].forEach((n) => {
      const idx = (n + PROJECTS.length) % PROJECTS.length;
      const img = new Image();
      img.src = window.innerWidth <= 760 ? artUrlSm(PROJECTS[idx].key) : artUrl(PROJECTS[idx].key);
    });
  }

  function select(i, opts) {
    const idx = ((i % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[idx];
    current = idx;

    setArt(p.key);
    preload(idx);

    if (elNum) elNum.textContent = pad2(idx + 1);
    if (elTag) elTag.textContent = p.tag;
    if (elTitle) {
      elTitle.textContent = p.title;
      elTitle.classList.remove("swap");
      void elTitle.offsetWidth;
      elTitle.classList.add("swap");
    }
    if (elDesc) {
      elDesc.textContent = p.desc;
      elDesc.classList.remove("swap");
      void elDesc.offsetWidth;
      elDesc.classList.add("swap");
    }
    if (elMetrics) {
      elMetrics.innerHTML = p.metrics
        .map((m) => '<div class="metric"><b>' + m[0] + "</b><span>" + m[1] + "</span></div>")
        .join("");
    }
    if (elTech) {
      elTech.innerHTML = p.tech.map((t) => "<span>" + t + "</span>").join("");
    }
    if (elRepo) {
      elRepo.href = p.repo;
      elRepo.setAttribute("aria-label", "Open the " + p.title + " repository on GitHub");
    }

    posters.forEach((el, k) => {
      const on = k === idx;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (!opts || opts.scrollIntoView !== false) scrollPosterIntoView(idx);
  }

  function scrollPosterIntoView(idx) {
    if (!track) return;
    const el = posters[idx];
    if (!el) return;
    const pad = 24;
    const left = el.offsetLeft;
    const right = left + el.offsetWidth;
    if (left - pad < track.scrollLeft) {
      track.scrollTo({ left: left - pad, behavior: "smooth" });
    } else if (right + pad > track.scrollLeft + track.clientWidth) {
      track.scrollTo({ left: right - track.clientWidth + pad, behavior: "smooth" });
    }
  }

  function updateRailProgress() {
    if (!track || !railBar) return;
    const max = track.scrollWidth - track.clientWidth;
    const p = max > 0 ? track.scrollLeft / max : 0;
    const w = Math.max(8, (track.clientWidth / track.scrollWidth) * 100);
    railBar.style.width = w.toFixed(2) + "%";
    railBar.style.left = (p * (100 - w)).toFixed(2) + "%";
  }

  buildRail();
  if (PROJECTS.length) select(0, { scrollIntoView: false });
  updateRailProgress();

  /* arrows */
  const step = () => {
    const first = posters[0];
    const w = first ? first.offsetWidth + 14 : 160;
    return w * 3;
  };
  $("#rail-next")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  $("#rail-prev")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  $("#reel-advance")?.addEventListener("click", () => select(current + 1));

  track?.addEventListener("scroll", updateRailProgress, { passive: true });

  /* keyboard: arrows drive the reel whenever it fills the screen */
  function reelIsOnScreen() {
    if (!reel) return false;
    const r = reel.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    return r.top < vh * 0.45 && r.bottom > vh * 0.55;
  }
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (!reelIsOnScreen()) return;
    if (e.key === "ArrowRight") { e.preventDefault(); select(current + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); select(current - 1); }
    else if (e.key === "Home") { e.preventDefault(); select(0); }
    else if (e.key === "End") { e.preventDefault(); select(PROJECTS.length - 1); }
  });

  /* wheel over the rail scrolls the row, then releases the page */
  track?.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const max = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= 0;
      const atEnd = track.scrollLeft >= max - 1;
      if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return;
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    },
    { passive: false }
  );

  /* drag to scroll */
  let dragging = false;
  let startX = 0;
  let startLeft = 0;
  let moved = false;
  track?.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) {
      moved = true;
      track.classList.add("was-dragging");
      track.scrollLeft = startLeft - dx;
    }
  });
  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");
    setTimeout(() => track.classList.remove("was-dragging"), 40);
  });

  /* spotlight follows the pointer across the reel */
  const reel = $(".reel");
  reel?.addEventListener("pointermove", (e) => {
    const r = reel.getBoundingClientRect();
    reel.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(2) + "%");
    reel.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(2) + "%");
  });

  /* ── mobile menu ──────────────────────────────────────── */
  const navToggle = $("#nav-toggle");
  const mobileMenu = $("#mobile-menu");
  function setMenu(open) {
    if (!mobileMenu || !navToggle) return;
    document.documentElement.classList.toggle("is-menu-open", open);
    mobileMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  navToggle?.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("is-open")));
  $$(".mobile-nav a, .mobile-menu-foot a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 760) setMenu(false); });

  /* ── swipe the artwork to change project (touch) ──────── */
  const artZone = $(".reel-bg");
  let touchX = 0, touchY = 0, touching = false;
  artZone?.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    touchX = t.clientX; touchY = t.clientY; touching = true;
  }, { passive: true });
  artZone?.addEventListener("touchend", (e) => {
    if (!touching) return;
    touching = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchX;
    const dy = t.clientY - touchY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.3) select(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ── gentle magnetic pull on primary buttons ──────────── */
  const hasHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (hasHover) $$(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      btn.style.transform = "translate(" + (x * 5).toFixed(2) + "px," + (y * 4).toFixed(2) + "px)";
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  /* ── smooth anchor scroll offset for the fixed bar ────── */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      const offset = window.innerWidth <= 760 ? (id === "#top" || id === "#work" ? 0 : 58) : (id === "#top" || id === "#work" ? 0 : 76);
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });

  onScroll();
  paintStatement();
  window.addEventListener("resize", () => {
    updateRailProgress();
    paintStatement();
  });
})();
