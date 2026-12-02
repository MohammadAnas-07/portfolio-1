// =========================
// INTRO SPLASH
// =========================

(function () {
  var splash = document.getElementById("intro-splash");
  if (!splash) return;

  var root = document.documentElement;
  root.classList.add("intro-splash-active");

  function lockBody() {
    if (document.body) document.body.classList.add("intro-splash-active");
  }
  lockBody();
  document.addEventListener("DOMContentLoaded", lockBody);

  window.setTimeout(function () {
    splash.classList.add("is-hidden");
    root.classList.remove("intro-splash-active");
    if (document.body) document.body.classList.remove("intro-splash-active");

    window.setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 400);
  }, 1000);
})();

// =========================
// MOBILE MENU & ACCESSIBILITY
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar = document.querySelector(".navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
  ".project, .about-card, .skills-wrapper, .contact, .cert-card, .education-card"
);

if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// =========================
// SKILLS ROW: DRAG, MOMENTUM, KEYBOARD
// =========================
// Touch uses native scrolling. Mouse drags are handled here with pointer
// events, plus a short glide on release (skipped for reduced motion).

const skillsRow = document.querySelector(".skills-wrapper");

if (skillsRow) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const DRAG_THRESHOLD = 5; // px before a press counts as a drag
  const FRICTION = 0.95; // velocity kept per 16ms frame
  const KEY_STEP = 240; // px per arrow key press

  let pointerId = null;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0; // px per ms
  let glideFrame = 0;
  let suppressClick = false;

  const maxScroll = () => skillsRow.scrollWidth - skillsRow.clientWidth;

  const updateEdges = () => {
    skillsRow.classList.toggle("is-scrollable", maxScroll() > 1);
    skillsRow.classList.toggle("at-end", skillsRow.scrollLeft >= maxScroll() - 2);
  };

  const stopGlide = () => {
    if (glideFrame) cancelAnimationFrame(glideFrame);
    glideFrame = 0;
  };

  const finishDrag = () => {
    stopGlide();
    skillsRow.classList.remove("is-dragging");
  };

  const glide = () => {
    let prev = performance.now();
    const step = (now) => {
      const dt = Math.min(now - prev, 32);
      prev = now;
      skillsRow.scrollLeft += velocity * dt;
      velocity *= Math.pow(FRICTION, dt / 16);
      const atEdge = skillsRow.scrollLeft <= 0 || skillsRow.scrollLeft >= maxScroll() - 1;
      if (Math.abs(velocity) > 0.02 && !atEdge) {
        glideFrame = requestAnimationFrame(step);
      } else {
        glideFrame = 0;
        finishDrag();
      }
    };
    glideFrame = requestAnimationFrame(step);
  };

  skillsRow.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    stopGlide();
    skillsRow.classList.remove("is-dragging");
    pointerId = e.pointerId;
    isDragging = false;
    suppressClick = false;
    startX = lastX = e.clientX;
    startScroll = skillsRow.scrollLeft;
    lastTime = e.timeStamp;
    velocity = 0;
  });

  skillsRow.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;

    if (!isDragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      isDragging = true;
      skillsRow.setPointerCapture(pointerId);
      skillsRow.classList.add("is-dragging");
    }

    e.preventDefault();
    skillsRow.scrollLeft = startScroll - dx;

    const dt = e.timeStamp - lastTime;
    if (dt > 0) {
      const instant = (lastX - e.clientX) / dt;
      velocity = 0.8 * instant + 0.2 * velocity;
    }
    lastX = e.clientX;
    lastTime = e.timeStamp;
  });

  const endPointer = (e) => {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    if (!isDragging) return;
    isDragging = false;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);

    // Holding still before letting go means no glide
    if (e.timeStamp - lastTime > 80) velocity = 0;

    if (reducedMotion.matches || Math.abs(velocity) < 0.05) {
      finishDrag();
    } else {
      glide();
    }
  };

  skillsRow.addEventListener("pointerup", endPointer);
  skillsRow.addEventListener("pointercancel", endPointer);

  // A drag must never count as a click on anything inside the row
  skillsRow.addEventListener("click", (e) => {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }
  }, true);

  skillsRow.addEventListener("dragstart", (e) => e.preventDefault());

  // Wheel or touch scrolling cancels any running glide
  skillsRow.addEventListener("wheel", stopGlide, { passive: true });
  skillsRow.addEventListener("touchstart", stopGlide, { passive: true });

  skillsRow.addEventListener("keydown", (e) => {
    let left = null;
    if (e.key === "ArrowRight") left = KEY_STEP;
    else if (e.key === "ArrowLeft") left = -KEY_STEP;
    else if (e.key === "Home") left = -skillsRow.scrollLeft;
    else if (e.key === "End") left = maxScroll() - skillsRow.scrollLeft;
    if (left === null) return;
    e.preventDefault();
    stopGlide();
    skillsRow.scrollBy({ left, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  skillsRow.addEventListener("scroll", updateEdges, { passive: true });
  window.addEventListener("resize", updateEdges);
  updateEdges();
}

// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active-link");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });
});

// =========================
// SMOOTH LINK CLOSING
// =========================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("mobile-open");
    }
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
});

// =========================
// THEME TOGGLE
// =========================

const themeToggles = document.querySelectorAll(".theme-toggle");

const setTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
};

themeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    setTheme(newTheme);
  });
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    setTheme(e.matches ? "dark" : "light");
  }
});
