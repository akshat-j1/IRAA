// Page interactions: sticky header nav hide/show, mobile drawer, search feedback, missing assets

(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const backdrop = document.getElementById("drawer-backdrop");
  const searchForm = document.getElementById("header-search-form");
  const searchInput = document.getElementById("header-search-input");
  const searchStatus = document.getElementById("search-status");
  const cameraBtn = document.getElementById("search-camera-btn");
  const micBtn = document.getElementById("search-mic-btn");

  // -------------------------------------------------------------------------
  // 1. Sticky header: shadow on scroll + hide category nav on scroll down
  // -------------------------------------------------------------------------
  if (header) {
    let lastScrollY = window.scrollY;
    let ticking = false;
    const hideThreshold = 120;
    const deltaThreshold = 6;

    const updateHeaderOnScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      header.classList.toggle("is-scrolled", currentY > 8);

      const drawerIsOpen = drawer && !drawer.hidden;
      const megaPanel = document.getElementById("mega-menu-panel");
      const megaIsOpen = megaPanel && !megaPanel.hidden;
      if (drawerIsOpen || megaIsOpen || currentY <= hideThreshold) {
        header.classList.remove("nav-hidden");
      } else {
        const delta = currentY - lastScrollY;
        if (delta > deltaThreshold) {
          header.classList.add("nav-hidden");
        } else if (delta < -deltaThreshold) {
          header.classList.remove("nav-hidden");
        }
      }

      lastScrollY = currentY;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateHeaderOnScroll);
        }
      },
      { passive: true }
    );

    updateHeaderOnScroll();
  }

  // -------------------------------------------------------------------------
  // 2. Mobile drawer: open/close, backdrop, Escape, focus trap, scroll lock
  // -------------------------------------------------------------------------
  if (menuToggle && drawer && drawerClose && backdrop) {
    let closeTimer = null;

    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hidden);

    const openDrawer = () => {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.hidden = false;
      backdrop.hidden = false;
      // Force reflow so CSS transition plays cleanly
      void drawer.offsetWidth;
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      document.body.classList.add("drawer-open");
      menuToggle.setAttribute("aria-expanded", "true");
      if (header) header.classList.remove("nav-hidden");
      drawerClose.focus();
    };

    const closeDrawer = ({ restoreFocus = true } = {}) => {
      if (drawer.hidden) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("drawer-open");
      menuToggle.setAttribute("aria-expanded", "false");

      const finish = () => {
        drawer.hidden = true;
        backdrop.hidden = true;
        if (restoreFocus) menuToggle.focus();
      };

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        finish();
      } else {
        closeTimer = window.setTimeout(finish, 300);
      }
    };

    menuToggle.addEventListener("click", openDrawer);
    drawerClose.addEventListener("click", () => closeDrawer());
    backdrop.addEventListener("click", () => closeDrawer());

    drawer.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeDrawer({ restoreFocus: false });
      }
    });

    document.addEventListener("keydown", (event) => {
      if (drawer.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Close drawer automatically if resized back to desktop (1024px+)
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    desktopQuery.addEventListener("change", (event) => {
      if (event.matches && !drawer.hidden) {
        closeDrawer({ restoreFocus: false });
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3. Search bar feedback (empty-submit guard + camera/mic announcements)
  // -------------------------------------------------------------------------
  const announceSearch = (message) => {
    if (searchStatus) {
      searchStatus.textContent = message;
    }
  };

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (!query) {
        searchForm.classList.add("is-error");
        searchInput.focus();
        announceSearch("Enter a search term to look for jewellery.");
        return;
      }
      searchForm.classList.remove("is-error");
      announceSearch(`Searching for ${query}.`);
    });

    searchInput.addEventListener("input", () => {
      if (searchForm.classList.contains("is-error") && searchInput.value.trim()) {
        searchForm.classList.remove("is-error");
      }
    });
  }

  if (cameraBtn) {
    cameraBtn.addEventListener("click", () => {
      announceSearch("Visual search will be available soon.");
    });
  }

  if (micBtn) {
    micBtn.addEventListener("click", () => {
      announceSearch("Voice search will be available soon.");
    });
  }

  // -------------------------------------------------------------------------
  // 4. Missing asset image fallback: show a tinted box with the file name
  // -------------------------------------------------------------------------
  const replaceWithMissingBox = (img) => {
    if (!(img instanceof HTMLImageElement) || img.dataset.missingHandled) return;
    const rawSrc = img.getAttribute("src") || "";
    if (!/(^|\/)assets\//i.test(rawSrc)) return;

    img.dataset.missingHandled = "true";
    const fileName = rawSrc.split("/").pop().split("?")[0] || rawSrc;

    const placeholder = document.createElement("div");
    placeholder.className = img.className
      ? `${img.className} asset-missing`
      : "asset-missing";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", `Missing image: ${fileName}`);
    placeholder.dataset.assetSrc = rawSrc;

    const label = document.createElement("span");
    label.textContent = fileName;
    placeholder.appendChild(label);

    img.replaceWith(placeholder);
  };

  document.addEventListener(
    "error",
    (event) => {
      if (event.target instanceof HTMLImageElement) {
        replaceWithMissingBox(event.target);
      }
    },
    true
  );

  // Catch images that already failed before this script ran
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      replaceWithMissingBox(img);
    }
  });

  // -------------------------------------------------------------------------
  // 5. Hero carousel: 7 slides, natural aspect ratio, peeking sides, no autoplay
  // -------------------------------------------------------------------------
  const hero = document.getElementById("hero-carousel");
  const heroViewport = document.getElementById("hero-viewport");
  const heroTrack = document.getElementById("hero-track");
  const heroLive = document.getElementById("hero-live");
  const heroDots = Array.from(document.querySelectorAll(".hero-dot"));

  if (hero && heroViewport && heroTrack) {
    const realSlides = Array.from(heroTrack.querySelectorAll(".hero-slide"));
    const count = realSlides.length;

    if (count > 0) {
      const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      // Clone last & first slides so sides always peek smoothly on wrap
      const makeClone = (slide) => {
        const clone = slide.cloneNode(true);
        clone.removeAttribute("role");
        clone.removeAttribute("aria-roledescription");
        clone.removeAttribute("aria-label");
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");
        clone.dataset.clone = "true";
        return clone;
      };

      const cloneBefore = makeClone(realSlides[count - 1]);
      const cloneAfter = makeClone(realSlides[0]);
      heroTrack.insertBefore(cloneBefore, realSlides[0]);
      heroTrack.appendChild(cloneAfter);

      const allSlides = Array.from(heroTrack.querySelectorAll(".hero-slide"));
      // Track index 1 corresponds to real slide 0
      let trackIndex = 1;
      let isAnimating = false;

      const getRealIndex = (idx) => ((idx - 1) % count + count) % count;

      const getOffsetForIndex = (idx) => {
        const target = allSlides[idx];
        const viewportCenter = heroViewport.clientWidth / 2;
        const slideCenter = target.offsetLeft + target.offsetWidth / 2;
        return viewportCenter - slideCenter;
      };

      const updateActiveState = (announce = false) => {
        const realIdx = getRealIndex(trackIndex);

        allSlides.forEach((slide, i) => {
          const isCurrent = i === trackIndex;
          slide.classList.toggle("is-active", isCurrent);
          if (!slide.dataset.clone) {
            if (isCurrent) {
              slide.removeAttribute("inert");
            } else {
              slide.setAttribute("inert", "");
            }
          }
        });

        heroDots.forEach((dot, i) => {
          dot.setAttribute("aria-selected", i === realIdx ? "true" : "false");
        });

        if (announce && heroLive) {
          heroLive.textContent = `Slide ${realIdx + 1} of ${count}`;
        }
      };

      const applyTransform = (offsetPx, instant = false) => {
        heroTrack.classList.toggle("is-instant", instant);
        heroTrack.style.transform = `translate3d(${offsetPx}px, 0, 0)`;
        if (instant) {
          void heroTrack.offsetWidth;
          heroTrack.classList.remove("is-instant");
        }
      };

      const snapIfClone = () => {
        if (trackIndex === 0) {
          trackIndex = count;
          applyTransform(getOffsetForIndex(trackIndex), true);
          updateActiveState(false);
        } else if (trackIndex === count + 1) {
          trackIndex = 1;
          applyTransform(getOffsetForIndex(trackIndex), true);
          updateActiveState(false);
        }
        isAnimating = false;
      };

      const goToTrackIndex = (nextIdx, { announce = false, instant = false } = {}) => {
        if (isAnimating && !instant) return;
        const clamped = Math.max(0, Math.min(count + 1, nextIdx));
        if (clamped === trackIndex) return;

        trackIndex = clamped;
        updateActiveState(announce);

        if (instant || reducedMotionQuery.matches) {
          isAnimating = false;
          applyTransform(getOffsetForIndex(trackIndex), true);
          snapIfClone();
          return;
        }

        isAnimating = true;
        applyTransform(getOffsetForIndex(trackIndex), false);
      };

      const nextSlide = (announce = false, instant = false) =>
        goToTrackIndex(trackIndex + 1, { announce, instant });
      const prevSlide = (announce = false, instant = false) =>
        goToTrackIndex(trackIndex - 1, { announce, instant });

      heroTrack.addEventListener("transitionend", (event) => {
        if (event.target === heroTrack && event.propertyName === "transform") {
          snapIfClone();
        }
      });

      heroDots.forEach((dot) => {
        dot.addEventListener("click", () => {
          const idx = Number(dot.dataset.dotIndex);
          if (!Number.isNaN(idx)) {
            goToTrackIndex(idx + 1, { announce: true });
          }
        });
      });

      // Arrow keys + Home/End (keyboard-initiated actions must never animate)
      hero.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          prevSlide(true, true);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          nextSlide(true, true);
        } else if (event.key === "Home") {
          event.preventDefault();
          goToTrackIndex(1, { announce: true, instant: true });
        } else if (event.key === "End") {
          event.preventDefault();
          goToTrackIndex(count, { announce: true, instant: true });
        }
      });

      // Swipe / drag support
      let pointerDown = false;
      let startX = 0;
      let startY = 0;
      let deltaX = 0;
      let isHorizontalDrag = false;
      let baseOffset = 0;

      heroViewport.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        if (event.target.closest("a, button")) return;
        if (isAnimating) return;
        pointerDown = true;
        isHorizontalDrag = false;
        startX = event.clientX;
        startY = event.clientY;
        deltaX = 0;
        baseOffset = getOffsetForIndex(trackIndex);
      });

      heroViewport.addEventListener("pointermove", (event) => {
        if (!pointerDown) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (!isHorizontalDrag) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          if (Math.abs(dy) > Math.abs(dx)) {
            pointerDown = false;
            return;
          }
          isHorizontalDrag = true;
          heroViewport.classList.add("is-dragging");
          heroViewport.setPointerCapture(event.pointerId);
        }

        deltaX = dx;
        applyTransform(baseOffset + deltaX, true);
      });

      const endDrag = () => {
        if (!pointerDown) return;
        pointerDown = false;
        heroViewport.classList.remove("is-dragging");

        if (isHorizontalDrag) {
          const threshold = Math.min(60, heroViewport.clientWidth * 0.1);
          if (deltaX < -threshold) {
            nextSlide(true);
          } else if (deltaX > threshold) {
            prevSlide(true);
          } else {
            applyTransform(getOffsetForIndex(trackIndex), false);
          }
        }
        isHorizontalDrag = false;
        deltaX = 0;
      };

      heroViewport.addEventListener("pointerup", endDrag);
      heroViewport.addEventListener("pointercancel", endDrag);

      // Recalculate position cleanly on resize & image load (natural ratios)
      let resizeRaf = null;
      const recenter = () => {
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        resizeRaf = window.requestAnimationFrame(() => {
          applyTransform(getOffsetForIndex(trackIndex), true);
        });
      };
      window.addEventListener("resize", recenter);
      allSlides.forEach((slide) => {
        const img = slide.querySelector("img");
        if (img && !img.complete) {
          img.addEventListener("load", recenter, { once: true });
        }
      });

      // Initialize layout (autoplay intentionally OFF — no pause button)
      updateActiveState(false);
      applyTransform(getOffsetForIndex(trackIndex), true);
    }
  }

  // -------------------------------------------------------------------------
  // 6. Exchange Programme video poster button announcement
  // -------------------------------------------------------------------------
  const exchangePlayBtn = document.getElementById("exchange-play-btn");
  const exchangeVideoStatus = document.getElementById("exchange-video-status");

  if (exchangePlayBtn && exchangeVideoStatus) {
    exchangePlayBtn.addEventListener("click", () => {
      exchangeVideoStatus.textContent =
        "Exchange Programme video preview will be available soon.";
    });
  }

  // -------------------------------------------------------------------------
  // 7. Restrained scroll-triggered section reveals (honours reduced motion)
  // -------------------------------------------------------------------------
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  const motionReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    revealTargets.length > 0 &&
    !motionReduced &&
    "IntersectionObserver" in window
  ) {
    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

      revealTargets.forEach((el) => {
        // Immediately reveal sections already visible or above the fold
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-revealed");
        } else {
          observer.observe(el);
        }
      });
    }

  // -------------------------------------------------------------------------
  // 8. Desktop Mega Menu & Mobile Drawer Nested Accordions (from GEHNA_MENU_DATA)
  // -------------------------------------------------------------------------
  const menuData = window.GEHNA_MENU_DATA || null;
  const megaPanel = document.getElementById("mega-menu-panel");
  const megaTriggers = Array.from(
    document.querySelectorAll("button.header-nav-link[data-menu-key]")
  );

  const FALLBACK_ICONS = {
    necklace:
      '<svg class="icon mega-thumb-icon icon-light-custom" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M52 56c0 54 34 98 76 98s76-44 76-98"/><path d="M128 154v20"/><path d="M128 174l-18 22 18 24 18-24z"/></svg>',
    earring:
      '<svg class="icon mega-thumb-icon icon-light-custom" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><circle cx="84" cy="64" r="16"/><path d="M84 80v28m0 0l-22 36 22 34 22-34z"/><circle cx="172" cy="64" r="16"/><path d="M172 80v28m0 0l-22 36 22 34 22-34z"/></svg>',
    ring:
      '<svg class="icon mega-thumb-icon icon-light-custom" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><circle cx="128" cy="146" r="56"/><path d="M108 72l20-26 20 26-20 18z"/></svg>',
    pin:
      '<svg class="icon mega-thumb-icon icon-light-custom" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><circle cx="128" cy="128" r="24"/><path d="M128 60v24M128 172v24M60 128h24M172 128h24"/></svg>',
    set:
      '<svg class="icon mega-thumb-icon icon-light-custom" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M64 60c0 46 28 84 64 84s64-38 64-84"/><circle cx="128" cy="176" r="20"/><circle cx="66" cy="182" r="12"/><circle cx="190" cy="182" r="12"/></svg>',
    tag:
      '<svg class="icon mega-thumb-icon icon-ph" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M241.91 137.42L142.59 38.1a13.94 13.94 0 0 0-9.9-4.1H40a6 6 0 0 0-6 6v92.69a13.94 13.94 0 0 0 4.1 9.9l99.32 99.32a14 14 0 0 0 19.8 0l84.69-84.69a14 14 0 0 0 0-19.8m-8.49 11.31l-84.69 84.69a2 2 0 0 1-2.83 0L46.59 134.1a2 2 0 0 1-.59-1.41V46h86.69a2 2 0 0 1 1.41.59l99.32 99.31a2 2 0 0 1 0 2.83M94 84a10 10 0 1 1-10-10a10 10 0 0 1 10 10"/></svg>',
    gem:
      '<svg class="icon mega-thumb-icon icon-ph" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="m233.92 118.14l-96.06-96.06a14 14 0 0 0-19.72 0l-96.06 96.06a14 14 0 0 0 0 19.72l96.06 96.06a14 14 0 0 0 19.72 0l96-96.06a13.94 13.94 0 0 0 0-19.72Zm-8.49 11.24l-96.05 96.06a2 2 0 0 1-2.76 0l-96.05-96.06a2 2 0 0 1 0-2.76l96.05-96.06a2 2 0 0 1 2.76 0l96.05 96.06a2 2 0 0 1 0 2.76"/></svg>',
    gift:
      '<svg class="icon mega-thumb-icon icon-ph" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M216 74h-41.26a46.4 46.4 0 0 0 6-4.48a27.56 27.56 0 0 0 9.22-20A30.63 30.63 0 0 0 158.5 18a27.56 27.56 0 0 0-20 9.22A57.1 57.1 0 0 0 128 45.76a57.1 57.1 0 0 0-10.48-18.53A27.56 27.56 0 0 0 97.5 18A30.63 30.63 0 0 0 66 49.51a27.56 27.56 0 0 0 9.22 20a46 46 0 0 0 6 4.48H40A14 14 0 0 0 26 88v32a14 14 0 0 0 14 14h2v66a14 14 0 0 0 14 14h144a14 14 0 0 0 14-14v-66h2a14 14 0 0 0 14-14V88a14 14 0 0 0-14-14m-80.23-11c2.25-12.12 6.29-21.75 11.69-27.85a15.68 15.68 0 0 1 11.4-5.15h.55A18.6 18.6 0 0 1 178 49.14a15.68 15.68 0 0 1-5.18 11.4c-10.72 9.46-28.9 12.29-38.48 13.11c.25-2.89.66-6.57 1.43-10.65M83.45 35.45A18.7 18.7 0 0 1 96.59 30h.55a15.68 15.68 0 0 1 11.4 5.18c9.46 10.72 12.29 28.9 13.11 38.48c-2.89-.25-6.57-.68-10.61-1.43c-12.12-2.23-21.75-6.29-27.85-11.7A15.64 15.64 0 0 1 78 49.14a18.65 18.65 0 0 1 5.45-13.69M38 120V88a2 2 0 0 1 2-2h82v36H40a2 2 0 0 1-2-2m16 80v-66h68v68H56a2 2 0 0 1-2-2m148 0a2 2 0 0 1-2 2h-66v-68h68Zm16-80a2 2 0 0 1-2 2h-82V86h82a2 2 0 0 1 2 2Z"/></svg>',
    sparkle:
      '<svg class="icon mega-thumb-icon icon-ph" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M196.89 130.94L144.4 111.6l-19.34-52.49a13.92 13.92 0 0 0-26.12 0L79.6 111.6l-52.49 19.34a13.92 13.92 0 0 0 0 26.12L79.6 176.4l19.34 52.49a13.92 13.92 0 0 0 26.12 0l19.34-52.49l52.49-19.34a13.92 13.92 0 0 0 0-26.12"/></svg>'
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const renderTabContent = (section, tab) => {
    if (tab.cards) {
      const gridClass =
        section.layout === "wedding-cards"
          ? "mega-cards-grid mega-cards-wedding"
          : "mega-cards-grid mega-cards-gifting";
      const cardsHtml = tab.cards
        .map(
          (card) => `
          <a class="mega-image-card" href="${escapeHtml(card.href)}">
            <div class="mega-image-card-media-wrap">
              <img class="mega-image-card-media" src="${escapeHtml(card.img)}" alt="${escapeHtml(card.label)}" loading="lazy" decoding="async">
            </div>
            <span class="mega-image-card-label">${escapeHtml(card.label)}</span>
          </a>`
        )
        .join("");
      return `<div class="${gridClass}">${cardsHtml}</div>`;
    }

    const linksHtml = (tab.links || [])
      .map((item) => {
        const media = item.img
          ? `<img class="mega-thumb-img" src="${escapeHtml(item.img)}" alt="" aria-hidden="true" loading="lazy" decoding="async">`
          : FALLBACK_ICONS[item.icon] || FALLBACK_ICONS.sparkle;
        return `
          <li>
            <a class="mega-link-item" href="${escapeHtml(item.href)}">
              <span class="mega-thumb-wrap" aria-hidden="true">${media}</span>
              <span class="mega-link-label">${escapeHtml(item.label)}</span>
            </a>
          </li>`;
      })
      .join("");

    return `<ul class="mega-links-grid">${linksHtml}</ul>`;
  };

  const renderStrip = (strip) => {
    if (!strip) return "";
    const thumbs = strip.thumbs
      .map(
        (src) =>
          `<img class="mega-strip-thumb" src="${escapeHtml(src)}" alt="" aria-hidden="true" loading="lazy" decoding="async">`
      )
      .join("");
    return `
      <div class="mega-strip">
        <div class="mega-strip-left">
          <div class="mega-strip-thumbs" aria-hidden="true">${thumbs}</div>
          <div>
            <p class="mega-strip-heading">${escapeHtml(strip.heading)}</p>
            <p class="mega-strip-copy">${escapeHtml(strip.copy)}</p>
          </div>
        </div>
        <a class="mega-strip-cta" href="${escapeHtml(strip.href)}">View All</a>
      </div>`;
  };

  const renderPromo = (promo) => {
    if (!promo) return "";
    const arrowSvg =
      '<svg class="icon icon-ph" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="m220.24 132.24l-72 72a6 6 0 0 1-8.48-8.48L201.51 134H40a6 6 0 0 1 0-12h161.51l-61.75-61.76a6 6 0 0 1 8.48-8.48l72 72a6 6 0 0 1 0 8.48"/></svg>';

    if (promo.type === "gift-card") {
      return `
        <div class="mega-promo">
          <div class="gehna-gift-card" role="img" aria-label="IRAA Gift Card">
            <span class="gehna-gift-card-bow" aria-hidden="true"></span>
            <span class="gehna-gift-card-text">IRAA Gift Card</span>
          </div>
          <p class="mega-promo-caption">${escapeHtml(promo.caption)}</p>
          <a class="mega-promo-link" href="${escapeHtml(promo.href)}">
            <span>${escapeHtml(promo.linkLabel)}</span>${arrowSvg}
          </a>
        </div>`;
    }

    return `
      <div class="mega-promo">
        <div class="mega-promo-media-wrap">
          <img class="mega-promo-img" src="${escapeHtml(promo.img)}" alt="${escapeHtml(promo.alt)}" loading="lazy" decoding="async">
        </div>
        <p class="mega-promo-caption">${escapeHtml(promo.caption)}</p>
        <a class="mega-promo-link" href="${escapeHtml(promo.href)}">
          <span>${escapeHtml(promo.linkLabel)}</span>${arrowSvg}
        </a>
      </div>`;
  };

  if (menuData && megaPanel && megaTriggers.length > 0) {
    let activeKey = null;
    let activeTabIndex = 0;
    let openTimer = null;
    let closeTimer = null;
    let hideTimer = null;

    const clearTimers = () => {
      if (openTimer) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
    };

    const setMenuStateEvent = (open) => {
      document.dispatchEvent(
        new CustomEvent("gehna:menu-state", { detail: { open } })
      );
    };

    const syncTriggerStates = () => {
      megaTriggers.forEach((btn) => {
        btn.setAttribute(
          "aria-expanded",
          btn.dataset.menuKey === activeKey ? "true" : "false"
        );
      });
    };

    const renderPanel = (key, tabIdx = 0) => {
      const section = menuData[key];
      if (!section) return;
      const safeTabIdx = Math.max(0, Math.min(section.tabs.length - 1, tabIdx));
      activeTabIndex = safeTabIdx;
      const activeTab = section.tabs[safeTabIdx];

      const railHtml = section.tabs
        .map(
          (tab, i) => `
          <button
            class="mega-tab"
            type="button"
            role="tab"
            id="mega-tab-${key}-${tab.id}"
            aria-selected="${i === safeTabIdx ? "true" : "false"}"
            aria-controls="mega-tabpanel-${key}"
            tabindex="${i === safeTabIdx ? "0" : "-1"}"
            data-tab-index="${i}"
          >${escapeHtml(tab.label)}</button>`
        )
        .join("");

      const hasPromo = Boolean(section.promo);
      megaPanel.innerHTML = `
        <div class="mega-inner${hasPromo ? "" : " mega-no-right"}">
          <div class="mega-rail" role="tablist" aria-orientation="vertical" aria-label="${escapeHtml(section.label)} sections">
            ${railHtml}
          </div>
          <div class="mega-main">
            <div role="tabpanel" id="mega-tabpanel-${key}" aria-labelledby="mega-tab-${key}-${activeTab.id}">
              ${renderTabContent(section, activeTab)}
            </div>
            ${renderStrip(section.strip)}
          </div>
          ${renderPromo(section.promo)}
        </div>`;

      // Bind broken asset fallback to newly inserted images
      megaPanel.querySelectorAll("img").forEach((img) => {
        if (img.complete && img.naturalWidth === 0) {
          replaceWithMissingBox(img);
        }
      });

      // Bind left rail tab clicks & keyboard arrows
      const tabs = Array.from(megaPanel.querySelectorAll(".mega-tab"));
      tabs.forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          const nextIdx = Number(tabBtn.dataset.tabIndex);
          renderPanel(key, nextIdx);
          const refocused = megaPanel.querySelector(
            `.mega-tab[data-tab-index="${nextIdx}"]`
          );
          if (refocused) refocused.focus();
        });

        tabBtn.addEventListener("keydown", (event) => {
          const current = Number(tabBtn.dataset.tabIndex);
          let targetIdx = null;
          if (event.key === "ArrowDown") {
            targetIdx = (current + 1) % tabs.length;
          } else if (event.key === "ArrowUp") {
            targetIdx = (current - 1 + tabs.length) % tabs.length;
          } else if (event.key === "Home") {
            targetIdx = 0;
          } else if (event.key === "End") {
            targetIdx = tabs.length - 1;
          }
          if (targetIdx !== null) {
            event.preventDefault();
            renderPanel(key, targetIdx);
            const refocused = megaPanel.querySelector(
              `.mega-tab[data-tab-index="${targetIdx}"]`
            );
            if (refocused) refocused.focus();
          }
        });
      });

      // Close panel cleanly when a link inside is clicked
      megaPanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          closePanel({ restoreFocus: false, instant: true });
        });
      });
    };

    const openPanel = (key, { instant = false } = {}) => {
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      clearTimers();

      const switchingOpen = activeKey !== null && activeKey !== key;
      activeKey = key;
      syncTriggerStates();
      if (header) header.classList.remove("nav-hidden");

      renderPanel(key, 0);

      const useInstant = instant || switchingOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      megaPanel.classList.toggle("is-instant", useInstant);
      megaPanel.hidden = false;

      if (useInstant) {
        megaPanel.classList.add("is-open");
      } else {
        void megaPanel.offsetWidth;
        megaPanel.classList.add("is-open");
      }

      setMenuStateEvent(true);
    };

    const closePanel = ({ restoreFocus = false, instant = false } = {}) => {
      if (!activeKey) return;
      const prevBtn = megaTriggers.find(
        (btn) => btn.dataset.menuKey === activeKey
      );
      clearTimers();
      activeKey = null;
      syncTriggerStates();
      setMenuStateEvent(false);

      const useInstant = instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      megaPanel.classList.toggle("is-instant", useInstant);
      megaPanel.classList.remove("is-open");

      const finish = () => {
        if (!activeKey) {
          megaPanel.hidden = true;
          megaPanel.classList.remove("is-instant");
        }
        if (restoreFocus && prevBtn) prevBtn.focus();
      };

      if (useInstant) {
        finish();
      } else {
        hideTimer = window.setTimeout(finish, 110);
      }
    };

    const scheduleOpen = (key) => {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (activeKey === key) return;
      if (openTimer) window.clearTimeout(openTimer);
      openTimer = window.setTimeout(() => openPanel(key), activeKey ? 0 : 100);
    };

    const scheduleClose = () => {
      if (openTimer) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }
      if (closeTimer) window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => closePanel(), 200);
    };

    megaTriggers.forEach((btn) => {
      const key = btn.dataset.menuKey;

      btn.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") scheduleOpen(key);
      });

      btn.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") scheduleClose();
      });

      btn.addEventListener("click", (event) => {
        const isKeyboard = event.detail === 0;
        if (activeKey === key) {
          closePanel({ restoreFocus: false, instant: isKeyboard });
        } else {
          openPanel(key, { instant: isKeyboard });
        }
      });
    });

    megaPanel.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    });

    megaPanel.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") scheduleClose();
    });

    // Close on Escape and return focus to trigger
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeKey) {
        event.preventDefault();
        closePanel({ restoreFocus: true, instant: true });
      }
    });

    // Close when focus leaves header nav & panel
    if (header) {
      header.addEventListener("focusout", (event) => {
        if (!activeKey) return;
        const nextFocus = event.relatedTarget;
        if (nextFocus && (megaPanel.contains(nextFocus) || nextFocus.closest(".header-nav"))) {
          return;
        }
        window.setTimeout(() => {
          if (
            activeKey &&
            !megaPanel.contains(document.activeElement) &&
            !document.activeElement.closest(".header-nav")
          ) {
            closePanel({ restoreFocus: false, instant: true });
          }
        }, 0);
      });
    }

    // Close panel if resized below 1024px
    window
      .matchMedia("(max-width: 1023px)")
      .addEventListener("change", (event) => {
        if (event.matches && activeKey) {
          closePanel({ restoreFocus: false, instant: true });
        }
      });
  }

  // Upgrade mobile drawer category items into nested accordions using GEHNA_MENU_DATA
  const drawerList = document.querySelector(".drawer-list");
  if (menuData && drawerList) {
    const chevronSvg =
      '<svg class="icon icon-ph drawer-accordion-chevron" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="m213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32"/></svg>';

    Array.from(drawerList.querySelectorAll("li")).forEach((li) => {
      const link = li.querySelector("a.drawer-link");
      if (!link) return;
      const key = (link.getAttribute("href") || "").replace(/^#/, "");
      const section = menuData[key];
      if (!section) return;

      const iconEl = link.querySelector("svg");
      const iconHtml = iconEl ? iconEl.outerHTML : "";
      const subpanelId = `drawer-panel-${key}`;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "drawer-accordion-trigger";
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", subpanelId);
      trigger.innerHTML = `<span class="drawer-accordion-trigger-main">${iconHtml}<span>${escapeHtml(section.label)}</span></span>${chevronSvg}`;

      const subpanel = document.createElement("div");
      subpanel.className = "drawer-subpanel";
      subpanel.id = subpanelId;
      subpanel.hidden = true;

      subpanel.innerHTML = section.tabs
        .map((tab) => {
          const items = tab.cards || tab.links || [];
          const listId = `drawer-sub-${key}-${tab.id}`;
          const linksHtml = items
            .map(
              (item) =>
                `<li><a class="drawer-sub-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`
            )
            .join("");
          return `
            <button class="drawer-sub-trigger" type="button" aria-expanded="false" aria-controls="${listId}">
              <span>${escapeHtml(tab.label)}</span>
              ${chevronSvg}
            </button>
            <ul class="drawer-sub-list" id="${listId}" hidden>${linksHtml}</ul>`;
        })
        .join("");

      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        subpanel.hidden = expanded;
      });

      subpanel.querySelectorAll(".drawer-sub-trigger").forEach((subBtn) => {
        subBtn.addEventListener("click", () => {
          const expanded = subBtn.getAttribute("aria-expanded") === "true";
          const targetList = document.getElementById(
            subBtn.getAttribute("aria-controls")
          );
          subBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
          if (targetList) targetList.hidden = expanded;
        });
      });

      li.replaceChildren(trigger, subpanel);
    });
  }
})();
