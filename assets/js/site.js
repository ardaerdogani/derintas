// Derintaş Mermer, Granit, İnşaat — site.js
// Sayfa JavaScript kapalıyken de eksiksiz çalışır; bu dosya yalnızca kademeli iyileştirmeler ekler.
(function () {
  "use strict";

  /* 1 · Adresi kopyala (old-site.js davranışını korur) */
  var status = document.getElementById("kopya-durumu");
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var sub = btn.querySelector("[data-copy-status]");
    var original = sub ? sub.textContent : "";
    var timer;
    btn.hidden = false;

    function say(text) {
      if (sub) sub.textContent = text;
      if (status) status.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (sub) sub.textContent = original;
      }, 4000);
    }

    function selectAddress() {
      var node = document.getElementById("adres-metni");
      if (!node || !window.getSelection) return false;
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      return true;
    }

    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { say("Adres kopyalandı."); },
          function () { if (selectAddress()) say("Adres seçildi; kopyalayabilirsiniz."); }
        );
      } else if (selectAddress()) {
        say("Adres seçildi; kopyalayabilirsiniz.");
      }
    });
  });

  /* 2 · Üst menüde görünür bölümü işaretle (aria-current) */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if (navLinks.length) {
    var linkById = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      if (id) linkById[id] = link;
    });

    var trackedSections = ["atolye", "malzemeler", "uygulamalar", "referanslar", "teklif", "iletisim"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var currentActiveId = "";

    function setActiveNav(sectionId) {
      var targetId = sectionId === "iletisim" ? "teklif" : sectionId;
      if (targetId === currentActiveId) return;
      currentActiveId = targetId;
      navLinks.forEach(function (link) {
        if (link === linkById[targetId]) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateActiveNav() {
      if (!trackedSections.length) return;
      var header = document.querySelector(".masthead");
      var offset = (header ? header.offsetHeight : 0) + Math.min(window.innerHeight * 0.28, 220);
      var active = trackedSections[0].id;

      for (var i = 0; i < trackedSections.length; i++) {
        var rect = trackedSections[i].getBoundingClientRect();
        if (rect.top <= offset) {
          active = trackedSections[i].id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = trackedSections[trackedSections.length - 1].id;
      }

      setActiveNav(active);
    }

    var navTicking = false;
    function scheduleNavUpdate() {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(function () {
        navTicking = false;
        updateActiveNav();
      });
    }

    window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
    window.addEventListener("resize", scheduleNavUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleNavUpdate);
    updateActiveNav();
  }

  /* 3 · 36em altında sabit alt çubuk (WhatsApp / Ara) */
  var stickyBar = document.querySelector("[data-sticky-bar]");
  var heroActions = document.querySelector(".hero .actions");
  var enquiryActions = document.querySelector(".enquiry__actions .actions");
  var footer = document.querySelector(".footer");

  if (stickyBar && heroActions && "IntersectionObserver" in window) {
    var narrowQuery = window.matchMedia("(max-width: 35.99em)");
    var heroPassed = false;
    var enquiryVisible = false;
    var footerVisible = false;

    function syncStickyBar() {
      var shouldShow = narrowQuery.matches && heroPassed && !enquiryVisible && !footerVisible;
      stickyBar.hidden = !shouldShow;
    }

    var heroObserver = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      heroPassed = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      syncStickyBar();
    }, { threshold: 0 });

    heroObserver.observe(heroActions);

    var hideObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === enquiryActions) enquiryVisible = entry.isIntersecting;
        if (entry.target === footer) footerVisible = entry.isIntersecting;
      });
      syncStickyBar();
    }, { threshold: 0 });

    if (enquiryActions) hideObserver.observe(enquiryActions);
    if (footer) hideObserver.observe(footer);

    if (narrowQuery.addEventListener) {
      narrowQuery.addEventListener("change", syncStickyBar);
    } else if (narrowQuery.addListener) {
      narrowQuery.addListener(syncStickyBar);
    }

    // Sayfa ortadan açıldıysa ilk konumu hemen değerlendir
    heroPassed = heroActions.getBoundingClientRect().bottom <= 0;
    syncStickyBar();
  }

  /* 4 · Tezgâh krokisi (5.1) görünüm alanına girince bir kez çizilir */
  var sketch = document.querySelector(".sketch");
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (sketch && !motionQuery.matches && "IntersectionObserver" in window) {
    var paths = Array.prototype.slice.call(sketch.querySelectorAll(".sketch__line, .sketch__dim"));

    function finishSketchImmediately() {
      sketch.classList.remove("sketch--armed", "sketch--drawn");
      paths.forEach(function (path) {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
        path.style.removeProperty("--draw-delay");
      });
    }

    if (paths.length) {
      paths.forEach(function (path, idx) {
        if (typeof path.getTotalLength !== "function") return;
        var len = Math.ceil(path.getTotalLength());
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        path.style.setProperty("--draw-delay", Math.min(idx * 90, 540) + "ms");
      });

      sketch.classList.add("sketch--armed");

      var sketchObserver = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        if (!entry.isIntersecting) return;
        sketchObserver.unobserve(sketch);
        // Yeniden akış (reflow) ile ilk kapalı halden çizim geçişini başlat
        void sketch.getBoundingClientRect();
        sketch.classList.add("sketch--drawn");

        window.setTimeout(function () {
          finishSketchImmediately();
        }, 1700);
      }, { threshold: 0.25 });

      sketchObserver.observe(sketch);

      var onMotionChange = function (e) {
        if (e.matches) {
          sketchObserver.disconnect();
          finishSketchImmediately();
        }
      };
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener("change", onMotionChange);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(onMotionChange);
      }
    }
  }

  /* 5 · Referans galerisi büyütme görünümü (lightbox) */
  var lbLinks = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (lbLinks.length) {
    var testDialog = document.createElement("dialog");
    if (typeof testDialog.showModal === "function") {
      var dialog = document.createElement("dialog");
      dialog.className = "lightbox";
      dialog.setAttribute("aria-label", "Fotoğraf görünümü");
      dialog.innerHTML =
        '<div class="lightbox__frame">' +
          '<div class="lightbox__bar">' +
            '<span class="lightbox__count num" aria-live="polite"></span>' +
            '<div class="lightbox__controls">' +
              '<button class="lightbox__btn" type="button" data-lb-prev aria-label="Önceki fotoğraf">← Önceki</button>' +
              '<button class="lightbox__btn" type="button" data-lb-next aria-label="Sonraki fotoğraf">Sonraki →</button>' +
              '<button class="lightbox__btn" type="button" data-lb-close aria-label="Kapat">Kapat</button>' +
            '</div>' +
          '</div>' +
          '<div class="lightbox__media"><img class="lightbox__img" alt=""></div>' +
          '<p class="lightbox__caption"></p>' +
        '</div>';
      document.body.appendChild(dialog);

      var imgEl = dialog.querySelector(".lightbox__img");
      var capEl = dialog.querySelector(".lightbox__caption");
      var countEl = dialog.querySelector(".lightbox__count");
      var prevBtn = dialog.querySelector("[data-lb-prev]");
      var nextBtn = dialog.querySelector("[data-lb-next]");
      var closeBtn = dialog.querySelector("[data-lb-close]");
      var current = 0;
      var lastTrigger = null;

      function showLightbox(index) {
        current = (index + lbLinks.length) % lbLinks.length;
        var link = lbLinks[current];
        var thumb = link.querySelector("img");
        var fig = link.closest("figure");
        var figcap = fig ? fig.querySelector("figcaption") : null;

        imgEl.src = link.getAttribute("href");
        imgEl.alt = thumb ? thumb.getAttribute("alt") || "" : "";
        capEl.textContent = figcap ? figcap.textContent.trim() : "";
        countEl.textContent = (current + 1) + " / " + lbLinks.length;
      }

      lbLinks.forEach(function (link, idx) {
        link.addEventListener("click", function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          lastTrigger = link;
          showLightbox(idx);
          dialog.showModal();
          closeBtn.focus();
        });
      });

      prevBtn.addEventListener("click", function () { showLightbox(current - 1); });
      nextBtn.addEventListener("click", function () { showLightbox(current + 1); });
      closeBtn.addEventListener("click", function () { dialog.close(); });

      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });

      dialog.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); showLightbox(current - 1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); showLightbox(current + 1); }
      });

      dialog.addEventListener("close", function () {
        if (lastTrigger) lastTrigger.focus();
      });
    }
  }
})();
