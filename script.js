// Aktifkan kelas animasi scroll reveal saat JS siap
const root = document.documentElement;
root.classList.add("js-ready");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pengganti tema terang <-> gelap dengan transisi melingkar
const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  if (themeMeta) themeMeta.content = isDark ? "#0b0c0b" : "#f8f7f3";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Abaikan jika penyimpanan dibatasi
  }
}

try {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") applyTheme(saved);
} catch {
  // Gunakan default terang
}

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  if (document.startViewTransition && !reduceMotion) {
    document.startViewTransition(() => applyTheme(next)).ready.catch(() => {});
  } else {
    applyTheme(next);
  }
});

// Animasi saat menggulir: garis progres atas, paralaks foto hero, dan garis oranye lini masa
const progressBar = document.getElementById("scroll-progress");
const heroParallax = document.getElementById("hero-parallax");
const timeline = document.getElementById("timeline");
const timelineProgress = document.getElementById("timeline-progress");
const timelineSteps = Array.from(document.querySelectorAll("[data-step]"));
let ticking = false;

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const scrollTop = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, scrollTop / maxScroll)})`;
    }

    if (heroParallax && !reduceMotion && window.innerWidth > 992) {
      const shift = Math.min(44, scrollTop * 0.09);
      heroParallax.style.transform = `translate3d(0, ${shift}px, 0)`;
    }

    // Garis oranye vertikal di Jejak kerja mengikuti posisi gulir
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = vh * 0.68;
      const drawn = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
      timelineProgress.style.transform = `scaleY(${drawn})`;

      timelineSteps.forEach((step) => {
        if (step.hidden) return;
        const stepTop = step.getBoundingClientRect().top;
        step.classList.toggle("is-lit", stepTop < triggerY);
      });
    }

    ticking = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
onScroll();

// Scroll reveal untuk elemen yang masuk ke layar
const revealTargets = Array.from(document.querySelectorAll(".reveal"));
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// Buka/ringkas 4 pengalaman sebelumnya di Jejak kerja
const toggleTimeline = document.getElementById("toggle-timeline");
const extraItems = Array.from(document.querySelectorAll(".timeline-extra"));

if (toggleTimeline && extraItems.length > 0) {
  toggleTimeline.addEventListener("click", () => {
    const expanded = toggleTimeline.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    extraItems.forEach((item, idx) => {
      item.hidden = !next;
      if (next && !reduceMotion) {
        item.classList.add("reveal");
        item.classList.remove("is-visible");
        item.style.setProperty("--delay", `${idx * 70}ms`);
        requestAnimationFrame(() => item.classList.add("is-visible"));
      } else if (next) {
        item.classList.add("is-visible");
      }
    });
    toggleTimeline.setAttribute("aria-expanded", String(next));
    toggleTimeline.firstElementChild.textContent = next
      ? "Ringkas lagi"
      : `Buka ${extraItems.length} proyek sebelumnya`;
    onScroll();
  });
}

// Filter interaktif untuk seluruh 8 proyek
const filterBtns = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
const projectCards = Array.from(document.querySelectorAll("#project-grid .project-card"));

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    let shownIdx = 0;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.cat === filter;
      card.hidden = !match;
      if (match) {
        card.classList.add("is-visible");
        card.style.setProperty("--delay", `${Math.min(shownIdx, 3) * 55}ms`);
        shownIdx++;
      }
    });
    onScroll();
  });
});

// Scroll-spy untuk titik oranye aktif pada navigasi
const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
const navMap = new Map(navLinks.map((a) => [a.dataset.nav, a]));

if ("IntersectionObserver" in window && navLinks.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length === 0) return;

      const id = visible[0].target.id;
      navLinks.forEach((a) => a.removeAttribute("aria-current"));
      const active = navMap.get(id);
      if (active) active.setAttribute("aria-current", "true");
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5] }
  );

  navLinks.forEach((a) => {
    const section = document.getElementById(a.dataset.nav);
    if (section) navObserver.observe(section);
  });
}

// Salin alamat email
const copyBtn = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
let copyTimer;

if (navigator.clipboard && copyBtn) {
  copyBtn.hidden = false;
  copyBtn.addEventListener("click", async () => {
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText("setiawanteguh1304@gmail.com");
      copyBtn.textContent = "Email tersalin ✓";
      copyStatus.textContent = "Email sudah disalin, tinggal tempel.";
      copyTimer = setTimeout(() => {
        copyBtn.textContent = "Salin alamat email";
      }, 2400);
    } catch {
      copyStatus.textContent = "Belum bisa disalin. Blok alamat di kanan lalu salin manual.";
    }
  });
}
