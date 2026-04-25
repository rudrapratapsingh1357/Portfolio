/* ════════════════════════════════════════
   RUDRA PRATAP SINGH — PORTFOLIO SCRIPT
   Modern Interactions + Smooth UX
════════════════════════════════════════ */

/* ──────────────────────────────────────
   ACTIVE NAV LINK ON SCROLL
────────────────────────────────────── */
(function () {
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
})();

/* ──────────────────────────────────────
   SMOOTH SCROLL NAVIGATION
────────────────────────────────────── */
(function () {
  const anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (!target) return;

      e.preventDefault();

      const navHeight = 60;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    });
  });
})();

/* ──────────────────────────────────────
   SCROLL REVEAL ANIMATION
────────────────────────────────────── */
(function () {
  const revealTargets = document.querySelectorAll(
    ".proj-card, .why-card, .skill-item, .spec-row, .metric, .contact-link"
  );

  revealTargets.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = `
      opacity 0.6s ease ${i * 0.03}s,
      transform 0.6s ease ${i * 0.03}s
    `;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

/* ──────────────────────────────────────
   HERO METRICS COUNT-UP EFFECT
────────────────────────────────────── */
(function () {
  const metrics = document.querySelectorAll(".metric-val");

  if (!metrics.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;

      metrics.forEach((metric) => {
        const original = metric.innerText.trim();

        if (!/^\d+/.test(original)) return;

        const endValue = parseInt(original);
        let start = 0;

        const interval = setInterval(() => {
          start++;
          metric.innerText = start + original.replace(/[0-9]/g, "");

          if (start >= endValue) {
            metric.innerText = original;
            clearInterval(interval);
          }
        }, 40);
      });

      observer.disconnect();
    },
    { threshold: 0.5 }
  );

  observer.observe(document.querySelector(".hero-metrics"));
})();

/* ──────────────────────────────────────
   PARALLAX BACKGROUND GRID
────────────────────────────────────── */
(function () {
  const grid = document.querySelector(".cad-grid");

  if (!grid) return;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY * 0.15;
      grid.style.transform = `translateY(${y}px)`;
    },
    { passive: true }
  );
})();

/* ──────────────────────────────────────
   SYSTEM PANEL FLOAT ANIMATION
────────────────────────────────────── */
(function () {
  const panel = document.querySelector(".systems-panel");

  if (!panel) return;

  let angle = 0;

  function animate() {
    angle += 0.01;

    const y = Math.sin(angle) * 8;
    const x = Math.cos(angle * 0.7) * 4;

    panel.style.transform = `translate(${x}px, ${y}px)`;

    requestAnimationFrame(animate);
  }

  animate();
})();

/* ──────────────────────────────────────
   HOVER TILT ON PROJECT CARDS
────────────────────────────────────── */
(function () {
  const cards = document.querySelectorAll(".proj-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;

      card.style.transform = `
        perspective(700px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-4px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
})();

/* ──────────────────────────────────────
   ACTIVE NAV STYLE INJECTION
────────────────────────────────────── */
(function () {
  const style = document.createElement("style");

  style.innerHTML = `
    .nav-links a.active{
      color: var(--orange);
      background: rgba(245,98,46,0.06);
    }
  `;

  document.head.appendChild(style);
})();

/* ──────────────────────────────────────
   PRELOADER FADE-IN
────────────────────────────────────── */
window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  requestAnimationFrame(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  });
});