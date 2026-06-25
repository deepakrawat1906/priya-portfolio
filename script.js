const viewLinks = Array.from(document.querySelectorAll("[data-view-link]"));
const views = Array.from(document.querySelectorAll("[data-view]"));
const modal = document.querySelector(".case-modal");
const modalTitle = document.querySelector("#modal-title");
const modalCopy = document.querySelector("#modal-copy");
const modalClose = document.querySelector(".modal-close");
const adobeSlider = document.querySelector(".adobe-slider");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const cases = {
  lma: {
    title: "01 Last Mile App",
    copy: "A delivery tracking application for Champs at Furlenco, designed around structured trip details, tracking, priority visits, and parked visits.",
    view: "case-lma"
  },
  comrade: {
    title: "11 Comrade",
    copy: "A trip-management improvement for finding trips by Trip ID, vehicle number, or Champ name without scrolling through long card lists."
  },
  cqmt: {
    title: "10 CQMT",
    copy: "A lead-management dashboard for customer product concerns, with tracking, workflow automation, tagging, filtering, vendor management, and logging."
  },
  unlmtd: {
    title: "02 UNLMTD Rewrite",
    copy: "A subscription-based furniture and lifestyle rental experience where users can rent any five products for a monthly plan.",
    view: "case-unlmtd"
  },
  payments: {
    title: "03 Payments & Invoices",
    copy: "Payment and invoice features designed to give customers clear visibility into transactions, billing details, and payment-to-bill tracking.",
    view: "case-payments"
  },
  conversa: {
    title: "04 ConversaAI",
    copy: "An AI-powered chat solution for website engagement and support, designed as a plugin experience for customer conversations.",
    view: "case-conversa"
  },
  designit: {
    title: "05 Design.it",
    copy: "A freelance opportunity platform for designers, helping match creative professionals with projects suited to their skills.",
    view: "case-designit"
  },
  swap: {
    title: "06 Swap & Relocation",
    copy: "A prototype concept for Furlenco UNLMTD services such as Experience Swap and We Move with You relocation."
  },
  diysr: {
    title: "12 DIY S&R",
    copy: "An end-to-end workflow for service and replacement orders, focused on product concern handling and capacity management."
  },
  payterminate: {
    title: "13 Pay & Terminate",
    copy: "A mechanism to help settle outstanding dues before returns, with a dispute workflow when customers disagree with charges."
  },
  orderskip: {
    title: "14 Order Skip + Tenure",
    copy: "A checkout and cart simplification project designed to reduce drop-off between cart and order summary."
  },
  workwave: {
    title: "15 WorkWave",
    copy: "A career discovery prototype that connects users with employers and positions tailored to their skills and aspirations."
  },
  "global-figma": {
    title: "Global Indian",
    copy: "Figma link placeholder from the source design. The live website link is active on the right side of this row."
  },
  "gpt-figma": {
    title: "Girl Power Talk",
    copy: "Figma link placeholder from the source design. The live website link is active on the right side of this row."
  }
};

function showView(name) {
  const next = views.find((view) => view.dataset.view === name) ? name : "home";

  views.forEach((view) => {
    view.classList.toggle("is-visible", view.dataset.view === next);
  });

  viewLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.viewLink === next);
  });

  document.body.dataset.currentView = next;
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    updateScrollProgress();
  });
}

function syncFromHash() {
  const hash = window.location.hash.replace("#", "");
  showView(hash || "home");
}

viewLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const view = link.dataset.viewLink;
    history.pushState(null, "", `#${view}`);
    showView(view);
  });
});

document.querySelectorAll("[data-case]").forEach((button) => {
  button.addEventListener("click", () => {
    const data = cases[button.dataset.case];
    if (!data) return;
    if (data.view) {
      history.pushState(null, "", `#${data.view}`);
      showView(data.view);
      return;
    }
    modalTitle.textContent = data.title;
    modalCopy.textContent = data.copy;
    modal.hidden = false;
    modalClose.focus();
  });
});

document.querySelectorAll("[data-case-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const data = cases[link.dataset.caseLink];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalCopy.textContent = data.copy;
    modal.hidden = false;
    modalClose.focus();
  });
});

function closeModal() {
  modal.hidden = true;
}

function initAutoSlider(slider) {
  if (!slider || prefersReducedMotion) return;

  const originalSlides = Array.from(slider.children);
  if (originalSlides.length < 2) return;

  originalSlides.forEach((slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    slider.appendChild(clone);
  });

  let isPaused = false;
  let resumeTimer = 0;
  const speed = 0.45;

  const pause = () => {
    isPaused = true;
    window.clearTimeout(resumeTimer);
  };

  const resumeSoon = () => {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => {
      isPaused = false;
    }, 1200);
  };

  const tick = () => {
    if (!isPaused) {
      const loopWidth = slider.scrollWidth / 2;
      slider.scrollLeft += speed;
      if (slider.scrollLeft >= loopWidth) slider.scrollLeft -= loopWidth;
    }
    requestAnimationFrame(tick);
  };

  slider.addEventListener("mouseenter", pause);
  slider.addEventListener("mouseleave", resumeSoon);
  slider.addEventListener("focusin", pause);
  slider.addEventListener("focusout", resumeSoon);
  slider.addEventListener("pointerdown", pause);
  slider.addEventListener("pointerup", resumeSoon);
  slider.addEventListener("wheel", resumeSoon, { passive: true });

  requestAnimationFrame(tick);
}

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
  document.body.style.setProperty("--scroll-progress", progress.toString());
  document.body.classList.toggle("has-scrolled", window.scrollY > 10);
}

function initRevealMotion() {
  const revealTargets = document.querySelectorAll(
    ".section-title, .project-card, .art-slide, .about-copy, .experience-row, .contact-panel, .figma-row, .live-row, .resume-shell"
  );

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("revealed"));
    return;
  }

  revealTargets.forEach((target) => target.classList.add("reveal-ready"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px 18% 0px", threshold: 0.01 }
  );

  revealTargets.forEach((target) => observer.observe(target));
}

function initPointerGlow() {
  if (prefersReducedMotion) return;

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--glow-x", `${x}%`);
      card.style.setProperty("--glow-y", `${y}%`);
    });
  });
}

function initMarquees() {
  document.querySelectorAll(".marquee").forEach((marquee) => {
    const content = marquee.innerHTML.trim();
    if (!content || marquee.querySelector(".marquee-track")) return;

    marquee.innerHTML = `
      <div class="marquee-track">${content}</div>
      <div class="marquee-track" aria-hidden="true">${content}</div>
    `;
  });
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

const resumeAction = document.querySelector("[data-action='resume']");
if (resumeAction) {
  resumeAction.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", "#resume");
    showView("resume");
  });
}

initMarquees();
initAutoSlider(adobeSlider);
initRevealMotion();
initPointerGlow();
updateScrollProgress();

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("hashchange", syncFromHash);
syncFromHash();
