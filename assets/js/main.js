"use strict";

(function ($, window, document) {
  if (!$) {
    console.error("MediC365 requires jQuery before main.js.");
    return;
  }

  $(function () {
    const $window = $(window);
    const $document = $(document);
    const $header = $("#siteHeader");
    const $backToTop = $("#backToTop");
    const $year = $("#currentYear");
    const $navigation = $("#mainNavigation");
    const $demoForm = $("#demoForm");
    const $formFeedback = $("#formFeedback");
    const $heroVideo = $("#heroBackgroundVideo");
    const $heroVideoToggle = $("#heroVideoToggle");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Keep the displayed year current without requiring page-specific scripts.
    if ($year.length) {
      $year.text(new Date().getFullYear());
    }

    // Header elevation and back-to-top visibility share one passive scroll handler.
    let scrollTicking = false;
    function updateScrollState() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      $header.toggleClass("scrolled", scrollTop > 20);
      $backToTop.toggleClass("visible", scrollTop > 420);
      scrollTicking = false;
    }

    $window.on("scroll.medic365", function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollState);
        scrollTicking = true;
      }
    });
    updateScrollState();

    $backToTop.on("click.medic365", function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    });

    // Close the Bootstrap mobile navigation after a visitor chooses a destination.
    $navigation.on("click.medic365", 'a[href]', function () {
      if (window.innerWidth >= 1200 || !window.bootstrap || !this.getAttribute("href")) {
        return;
      }

      const href = this.getAttribute("href");
      if (href.charAt(0) === "#" || !href.includes("#")) {
        if ($navigation.hasClass("show")) {
          window.bootstrap.Collapse.getOrCreateInstance($navigation[0]).hide();
        }
      }
    });

    // Accessible platform tabs support pointer, Enter/Space and arrow-key navigation.
    const $platformTabs = $("[data-platform-tab]");
    const $platformPanels = $platformTabs.map(function () {
      return document.getElementById(this.getAttribute("data-platform-tab"));
    }).filter(function () {
      return Boolean(this);
    });

    function activatePlatformTab(tab, moveFocus) {
      if (!tab) return;

      const targetId = tab.getAttribute("data-platform-tab");
      $platformTabs.each(function () {
        const selected = this === tab;
        $(this)
          .toggleClass("active", selected)
          .attr("aria-selected", selected ? "true" : "false")
          .attr("tabindex", selected ? "0" : "-1");
      });

      $platformPanels.each(function () {
        this.hidden = this.id !== targetId;
      });

      if (moveFocus) tab.focus();
    }

    $platformTabs.each(function () {
      const tab = this;

      $(tab).on("click.medic365", function () {
        activatePlatformTab(tab, false);
      });

      $(tab).on("keydown.medic365", function (event) {
        const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
        if (!keys.includes(event.key) || !$platformTabs.length) return;

        event.preventDefault();
        const currentIndex = $platformTabs.index(tab);
        let nextIndex = currentIndex;

        if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % $platformTabs.length;
        if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + $platformTabs.length) % $platformTabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = $platformTabs.length - 1;

        activatePlatformTab($platformTabs.get(nextIndex), true);
      });
    });

    // Reveal a hidden platform group before following an in-page link to its content.
    $document.on("click.medic365", 'a[href^="#"]', function () {
      const targetId = this.getAttribute("href").slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      const $panel = $(target).closest(".module-group");
      if (!$panel.length || !$panel.prop("hidden")) return;

      const tab = $platformTabs.filter(function () {
        return this.getAttribute("data-platform-tab") === $panel.attr("id");
      }).get(0);

      if (tab) {
        activatePlatformTab(tab, false);
        window.requestAnimationFrame(function () {
          target.scrollIntoView({
            behavior: reduceMotion.matches ? "auto" : "smooth",
            block: "start"
          });
        });
      }
    });

    // Hero video remains optional and respects the visitor's reduced-motion preference.
    if ($heroVideo.length && $heroVideoToggle.length) {
      const video = $heroVideo.get(0);
      const $toggle = $heroVideoToggle;

      function setVideoControl(isPlaying) {
        const icon = isPlaying ? "pause" : "play";
        const label = isPlaying ? "Pause video" : "Play video";
        $toggle
          .attr("aria-label", label)
          .attr("aria-pressed", isPlaying ? "true" : "false")
          .html('<i class="bi bi-' + icon + '-fill" aria-hidden="true"></i><span>' + label + "</span>");
      }

      if (reduceMotion.matches) {
        video.pause();
        $toggle.prop("hidden", true);
      }

      $toggle.on("click.medic365", function () {
        if (video.paused) {
          const playRequest = video.play();
          if (playRequest && typeof playRequest.then === "function") {
            playRequest.then(function () {
              setVideoControl(true);
            }).catch(function () {
              setVideoControl(false);
            });
          }
        } else {
          video.pause();
          setVideoControl(false);
        }
      });

      if (typeof reduceMotion.addEventListener === "function") {
        reduceMotion.addEventListener("change", function (event) {
          if (event.matches) {
            video.pause();
            $toggle.prop("hidden", true);
            setVideoControl(false);
          } else {
            $toggle.prop("hidden", false);
          }
        });
      }
    }

    // Prototype-only feedback: never suggest that a request reached MediC365.
    if ($demoForm.length && $formFeedback.length) {
      $demoForm.on("submit.medic365", function (event) {
        event.preventDefault();

        const form = this;
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        $formFeedback
          .text("Thank you. This is a local website preview, so your information has not been sent or stored. Connect this form to a secure MediC365 endpoint before launch.")
          .addClass("visible")
          .attr("role", "status");

        form.reset();
      });

      $demoForm.on("input.medic365 change.medic365", "input, select, textarea", function () {
        $formFeedback.removeClass("visible").empty();
      });
    }
  });
})(window.jQuery, window, document);
