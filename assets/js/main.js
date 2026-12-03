"use strict";
document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  const year = document.getElementById("currentYear");
  const nav = document.getElementById("mainNavigation");
  const form = document.getElementById("demoForm");
  const feedback = document.getElementById("formFeedback");
  const heroVideo = document.getElementById("heroBackgroundVideo");
  const heroVideoToggle = document.getElementById("heroVideoToggle");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Keep the hero motion subtle and give visitors a clear pause control.
  if (heroVideo && heroVideoToggle) {
    if (reduceMotion.matches) heroVideo.pause();
    heroVideoToggle.addEventListener("click", function () {
      if (heroVideo.paused) {
        const playRequest = heroVideo.play();
        if (playRequest && typeof playRequest.then === "function") {
          playRequest.then(function () {
            heroVideoToggle.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i><span>Pause video</span>';
            heroVideoToggle.setAttribute("aria-label", "Pause background video");
            heroVideoToggle.setAttribute("aria-pressed", "false");
          }).catch(function () {});
        }
      } else {
        heroVideo.pause();
        heroVideoToggle.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i><span>Play video</span>';
        heroVideoToggle.setAttribute("aria-label", "Play background video");
        heroVideoToggle.setAttribute("aria-pressed", "true");
      }
    });
    reduceMotion.addEventListener && reduceMotion.addEventListener("change", function (event) {
      if (event.matches) {
        heroVideo.pause();
        heroVideoToggle.hidden = true;
      } else {
        heroVideoToggle.hidden = false;
        heroVideo.play().catch(function () {});
      }
    });
  }
  if (year) year.textContent = new Date().getFullYear();

  function onScroll() {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 20);
    if (backToTop) backToTop.classList.toggle("visible", y > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  if (nav && window.bootstrap) {
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 1200) {
          const collapse = bootstrap.Collapse.getInstance(nav);
          if (collapse && nav.classList.contains("show")) collapse.hide();
        }
      });
    });
  }

  // Accessible platform tabs: show one capability panel at a time.
  const platformTabs = Array.from(document.querySelectorAll("[data-platform-tab]"));
  const platformPanels = platformTabs
    .map(function (tab) { return document.getElementById(tab.dataset.platformTab); })
    .filter(Boolean);

  function activatePlatformTab(tab, shouldFocus) {
    if (!tab) return;
    const targetId = tab.dataset.platformTab;
    platformTabs.forEach(function (item) {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.tabIndex = selected ? 0 : -1;
    });
    platformPanels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });
    if (shouldFocus) tab.focus();
  }

  platformTabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { activatePlatformTab(tab, false); });
    tab.addEventListener("keydown", function (event) {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % platformTabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + platformTabs.length) % platformTabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = platformTabs.length - 1;
      activatePlatformTab(platformTabs[next], true);
    });
  });

  // If a mega-menu link points into a hidden platform panel, reveal that tab first.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      const id = link.getAttribute("href").slice(1);
      const target = id && document.getElementById(id);
      const panel = target && target.closest(".module-group");
      if (!panel || !panel.hidden) return;
      const tab = platformTabs.find(function (item) { return item.dataset.platformTab === panel.id; });
      if (tab) {
        activatePlatformTab(tab, false);
        window.setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
      }
    });
  });

  // Frontend-only demo form. Do not imply that details have been transmitted.
  if (form && feedback) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      feedback.textContent = "Thank you. This is a local website preview, so your information has not been sent or stored. Connect this form to a secure MediC365 endpoint before launch.";
      feedback.classList.add("visible");
      form.reset();
    });
  }
});
