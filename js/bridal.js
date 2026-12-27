// IRAA Bridal Page — Phase 1: Explore the Traditions book slider + global Pause animations toggle

(() => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const createBridalPhoto = (filename, width, height, alt = "") => {
    const img = document.createElement("img");
    img.className = "bridal-photo";
    img.width = width;
    img.height = height;
    img.alt = alt;
    img.decoding = "async";
    img.addEventListener("error", () => {
      const box = document.createElement("div");
      box.className = "bridal-missing";
      box.textContent = "Photo coming soon";
      img.replaceWith(box);
    }, { once: true });
    img.src = `assets/bridal/${filename}`;
    return img;
  };

  // -------------------------------------------------------------------------
  // 1. Global "Pause animations" button (stops all ambient loops)
  // -------------------------------------------------------------------------
  const pauseBtn = document.getElementById("pause-animations-btn");
  const pauseLabel = pauseBtn ? pauseBtn.querySelector(".bridal-motion-label") : null;
  let userPausedAll = reducedMotionQuery.matches;

  const syncPauseUI = () => {
    document.body.classList.toggle("animations-paused", userPausedAll);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", userPausedAll ? "true" : "false");
      pauseBtn.setAttribute(
        "aria-label",
        userPausedAll ? "Resume animations" : "Pause animations"
      );
    }
    if (pauseLabel) {
      pauseLabel.textContent = userPausedAll ? "Resume animations" : "Pause animations";
    }
  };

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      userPausedAll = !userPausedAll;
      syncPauseUI();
    });
  }

  reducedMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      userPausedAll = true;
      syncPauseUI();
    }
  });

  syncPauseUI();

  // Pause ambient petal layers whenever off-screen
  const ambientLayers = Array.from(document.querySelectorAll("[data-ambient-layer]"));
  if ("IntersectionObserver" in window && ambientLayers.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-paused-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    ambientLayers.forEach((el) => observer.observe(el));
  }

  // -------------------------------------------------------------------------
  // 2. Phase 1: "Explore the Traditions" book-style page-turn slider
  // -------------------------------------------------------------------------
  const TRADITIONS = [
    {
      num: "01 / 04",
      chapter: "Chapter I",
      title: "Bengali Bride",
      copy: "Handcrafted gold chokers, layered sitahaars, and scalloped bangles paired with crimson silk and heirloom motifs.",
      mainImg: "tradition-bengali.webp",
      mainAlt: "Bengali bride in crimson silk and layered gold jewellery",
      detailA: "tradition-bengali-detail-1.webp",
      capA: "Layered gold",
      detailB: "tradition-bengali-detail-2.webp",
      capB: "Bridal bangles"
    },
    {
      num: "02 / 04",
      chapter: "Chapter II",
      title: "South Indian Bride",
      copy: "Temple-carved harams, antique gold kasu malas, and bell jhumkas illuminated by deep maroon Kanjeevaram silk.",
      mainImg: "tradition-south.webp",
      mainAlt: "South Indian bride in maroon silk with a temple haram and jasmine in her hair",
      detailA: "tradition-south-detail-1.webp",
      capA: "Temple haram",
      detailB: "tradition-south-detail-2.webp",
      capB: "Gold jhumkas"
    },
    {
      num: "03 / 04",
      chapter: "Chapter III",
      title: "North Indian Bride",
      copy: "Statement bridal chokers, polki-inspired drops, and stacked kadas styled for luminous evening pheras.",
      mainImg: "tradition-north.webp",
      mainAlt: "North Indian bride in wine-coloured embroidery with a polki choker",
      detailA: "tradition-north-detail-1.webp",
      capA: "Bridal choker",
      detailB: "tradition-north-detail-2.webp",
      capB: "Stacked kadas"
    },
    {
      num: "04 / 04",
      chapter: "Chapter IV",
      title: "Marathi Bride",
      copy: "Fine gold naths, pearl-trimmed thushis, and sculptural bangles echoing heritage craftsmanship with effortless grace.",
      mainImg: "tradition-marathi.webp",
      mainAlt: "Marathi bride in green Paithani silk with a pearl nath and gold thushi",
      detailA: "tradition-marathi-detail-1.webp",
      capA: "Pearl nath",
      detailB: "tradition-marathi-detail-2.webp",
      capB: "Heritage thushi"
    }
  ];

  const bookOpen = document.getElementById("bookOpen");
  const bookPrev = document.getElementById("bookPrev");
  const bookNext = document.getElementById("bookNext");
  const bookShelf = document.getElementById("bookShelf");
  const bookTurnSheet = document.getElementById("bookTurnSheet");
  const bookMainPhoto = document.getElementById("bookMainPhoto");
  const bookPageNum = document.getElementById("bookPageNum");
  const bookChapter = document.getElementById("bookChapter");
  const bookTitle = document.getElementById("bookTitle");
  const bookCopy = document.getElementById("bookCopy");
  const bookPolaroids = document.getElementById("bookPolaroids");
  const bookLive = document.getElementById("bookLive");

  if (bookOpen && bookShelf) {
    let currentIndex = 0;
    let isTurning = false;

    const renderShelf = () => {
      bookShelf.innerHTML = "";
      for (let step = 0; step < TRADITIONS.length - 1; step++) {
        const idx = (currentIndex + 1 + step) % TRADITIONS.length;
        const item = TRADITIONS[idx];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "book-spine-btn";
        btn.dataset.step = String(step);

        const indexEl = document.createElement("span");
        indexEl.className = "book-spine-index";
        indexEl.textContent = String(idx + 1).padStart(2, "0");

        const labelEl = document.createElement("span");
        labelEl.className = "book-spine-label";
        labelEl.textContent = item.title;

        btn.append(labelEl, indexEl);
        btn.addEventListener("click", () => goTo(idx));
        bookShelf.appendChild(btn);
      }
    };

    const renderSpread = (index) => {
      const item = TRADITIONS[index];
      bookMainPhoto.replaceChildren(createBridalPhoto(item.mainImg, 864, 1080, item.mainAlt));
      bookPageNum.textContent = item.num;
      bookChapter.textContent = item.chapter;
      bookTitle.textContent = item.title;
      bookCopy.textContent = item.copy;

      const polaroids = bookPolaroids.querySelectorAll(".book-polaroid");
      if (polaroids[0]) {
        polaroids[0].querySelector(".book-polaroid-img").replaceChildren(createBridalPhoto(item.detailA, 1152, 864));
        polaroids[0].querySelector(".book-polaroid-caption").textContent = item.capA;
      }
      if (polaroids[1]) {
        polaroids[1].querySelector(".book-polaroid-img").replaceChildren(createBridalPhoto(item.detailB, 1152, 864));
        polaroids[1].querySelector(".book-polaroid-caption").textContent = item.capB;
      }

      renderShelf();
      if (bookLive) {
        bookLive.textContent = `${item.title}, page ${index + 1} of ${TRADITIONS.length}`;
      }
    };

    const goTo = (targetIdx, { instant = false } = {}) => {
      const nextIdx = (targetIdx + TRADITIONS.length) % TRADITIONS.length;
      if (nextIdx === currentIndex || isTurning) return;

      const noTurn = instant || reducedMotionQuery.matches || userPausedAll;
      if (noTurn) {
        currentIndex = nextIdx;
        renderSpread(currentIndex);
        return;
      }

      isTurning = true;
      // Measured sequence: fade out (250ms), book tilt (-16deg, 900ms), sweep sheet (850ms), fade in (450ms delay 120ms)
      bookOpen.classList.add("is-fading-out", "is-turning");
      if (bookTurnSheet) {
        bookTurnSheet.classList.remove("is-sweeping");
        void bookTurnSheet.offsetWidth;
        bookTurnSheet.classList.add("is-sweeping");
      }

      window.setTimeout(() => {
        currentIndex = nextIdx;
        renderSpread(currentIndex);
      }, 360);

      window.setTimeout(() => {
        bookOpen.classList.remove("is-turning");
      }, 500);

      window.setTimeout(() => {
        bookOpen.classList.remove("is-fading-out");
        if (bookTurnSheet) bookTurnSheet.classList.remove("is-sweeping");
        isTurning = false;
      }, 860);
    };

    if (bookPrev) bookPrev.addEventListener("click", () => goTo(currentIndex - 1));
    if (bookNext) bookNext.addEventListener("click", () => goTo(currentIndex + 1));

    // Keyboard navigation (instant snap per motion principles)
    const stage = document.getElementById("bookStage");
    if (stage) {
      stage.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(currentIndex - 1, { instant: true });
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(currentIndex + 1, { instant: true });
        } else if (event.key === "Home") {
          event.preventDefault();
          goTo(0, { instant: true });
        } else if (event.key === "End") {
          event.preventDefault();
          goTo(TRADITIONS.length - 1, { instant: true });
        }
      });
    }

    // Touch / pointer swipe
    let pointerStartX = null;
    bookOpen.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button, a")) return;
      pointerStartX = event.clientX;
    });
    bookOpen.addEventListener("pointerup", (event) => {
      if (pointerStartX === null) return;
      const dx = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(dx) > 48) {
        goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    });
    bookOpen.addEventListener("pointercancel", () => {
      pointerStartX = null;
    });

    renderShelf();
  }

  // -------------------------------------------------------------------------
  // 3. Phase 2: "Save Your Date" 3D card flip (1150ms), strips swap, live countdown
  // -------------------------------------------------------------------------
  const stdFlip = document.getElementById("stdFlip");
  const stdForm = document.getElementById("stdForm");
  const stdDateInput = document.getElementById("stdDateInput");
  const stdNamesInput = document.getElementById("stdNamesInput");
  const stdError = document.getElementById("stdError");
  const stdFaceFront = document.getElementById("stdFaceFront");
  const stdFaceBack = document.getElementById("stdFaceBack");
  const stdDisplayNames = document.getElementById("stdDisplayNames");
  const stdDisplayDate = document.getElementById("stdDisplayDate");
  const stdEditBtn = document.getElementById("stdEditBtn");
  const stdLive = document.getElementById("stdLive");
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");

  const stdStripsWrap = document.getElementById("stdStrips");
  const stripA = document.getElementById("stripA");
  const stripB = document.getElementById("stripB");

  // Alternating photo strips swap every 3800ms (1500ms transition), paused off-screen / toggled / reduced motion
  if (stdStripsWrap && stripA && stripB) {
    let stripsInView = false;
    let stripTimer = null;

    const swapStrips = () => {
      if (!stripsInView || userPausedAll || reducedMotionQuery.matches) return;
      const aFront = stripA.classList.contains("at-front");
      stripA.classList.toggle("at-front", !aFront);
      stripA.classList.toggle("at-back", aFront);
      stripB.classList.toggle("at-front", aFront);
      stripB.classList.toggle("at-back", !aFront);
    };

    if ("IntersectionObserver" in window) {
      const stripObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            stripsInView = entry.isIntersecting;
          });
        },
        { threshold: 0.1 }
      );
      stripObs.observe(stdStripsWrap);
    } else {
      stripsInView = true;
    }

    stripTimer = window.setInterval(swapStrips, 3800);
    window.addEventListener("beforeunload", () => {
      if (stripTimer) window.clearInterval(stripTimer);
    });
  }

  if (stdFlip && stdForm && stdDateInput) {
    // Sensible default: 60 days from today so user can click straight away
    const defaultDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
    const pad = (n) => String(n).padStart(2, "0");
    stdDateInput.value = `${defaultDate.getFullYear()}-${pad(defaultDate.getMonth() + 1)}-${pad(defaultDate.getDate())}`;

    let countdownTimer = null;
    let targetTimestamp = null;

    const tickCountdown = () => {
      if (!targetTimestamp) return;
      const diff = Math.max(0, targetTimestamp - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      cdDays.textContent = pad(days);
      cdHours.textContent = pad(hours);
      cdMins.textContent = pad(mins);
      cdSecs.textContent = pad(secs);
    };

    const setFlipped = (flipped) => {
      stdFlip.classList.toggle("is-flipped", flipped);
      stdFaceFront.setAttribute("aria-hidden", flipped ? "true" : "false");
      stdFaceBack.setAttribute("aria-hidden", flipped ? "false" : "true");
      if (flipped) {
        stdFaceFront.setAttribute("inert", "");
        stdFaceBack.removeAttribute("inert");
        if (stdEditBtn) {
          window.setTimeout(() => stdEditBtn.focus({ preventScroll: true }), 400);
        }
      } else {
        stdFaceBack.setAttribute("inert", "");
        stdFaceFront.removeAttribute("inert");
        if (stdDateInput) {
          window.setTimeout(() => stdDateInput.focus({ preventScroll: true }), 400);
        }
      }
    };

    stdFaceBack.setAttribute("inert", "");

    stdForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const rawDate = stdDateInput.value;
      if (!rawDate) {
        stdError.textContent = "Please choose a wedding date to preview your countdown.";
        stdError.hidden = false;
        stdDateInput.focus();
        return;
      }

      const [yr, mo, dy] = rawDate.split("-").map(Number);
      const chosen = new Date(yr, mo - 1, dy, 0, 0, 0);
      if (Number.isNaN(chosen.getTime())) {
        stdError.textContent = "Please enter a valid date.";
        stdError.hidden = false;
        stdDateInput.focus();
        return;
      }

      stdError.hidden = true;
      targetTimestamp = chosen.getTime();

      const names = (stdNamesInput && stdNamesInput.value.trim()) || "Your Celebration";
      stdDisplayNames.textContent = names;
      stdDisplayDate.textContent = chosen.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      tickCountdown();
      if (countdownTimer) window.clearInterval(countdownTimer);
      countdownTimer = window.setInterval(tickCountdown, 1000);

      setFlipped(true);
      if (stdLive) {
        stdLive.textContent = `Save the Date card sealed for ${names}, ${stdDisplayDate.textContent}.`;
      }
    });

    if (stdEditBtn) {
      stdEditBtn.addEventListener("click", () => {
        if (countdownTimer) {
          window.clearInterval(countdownTimer);
          countdownTimer = null;
        }
        setFlipped(false);
        if (stdLive) stdLive.textContent = "Returned to date form.";
      });
    }
  }

  // -------------------------------------------------------------------------
  // 4. Phase 3: "Wedding Moodboard" — pinned cards, add, drag + buttons, reset
  // -------------------------------------------------------------------------
  const moodStage = document.getElementById("moodStage");
  const moodBoard = document.getElementById("moodBoard");
  const moodAddToggle = document.getElementById("moodAddToggle");
  const moodPickerDrawer = document.getElementById("moodPickerDrawer");
  const moodDrawerClose = document.getElementById("moodDrawerClose");
  const moodResetBtn = document.getElementById("moodResetBtn");
  const moodNoteForm = document.getElementById("moodNoteForm");
  const moodNoteInput = document.getElementById("moodNoteInput");
  const moodLive = document.getElementById("moodLive");

  if (moodStage && moodBoard) {
    const INITIAL_ITEMS = [
      { id: "mi-1", type: "photo", img: "mood-bridal-crimson.webp", cap: "Crimson silk & gold", rot: -5.0 },
      { id: "mi-2", type: "photo", img: "mood-polki-set.webp", cap: "Evening heirloom set", rot: 4.0 },
      { id: "mi-3", type: "note", text: "Warm brass lamps & soft jasmine garlands", rot: 3.5 },
      { id: "mi-4", type: "photo", img: "mood-bangles-stack.webp", cap: "Stacked bridal kadas", rot: -3.0 },
      { id: "mi-5", type: "note", text: "Ivory morning mehendi with delicate studs", rot: 5.0 },
      { id: "mi-6", type: "photo", img: "mood-jhumkas.webp", cap: "Sculpted temple jhumkas", rot: -4.5 }
    ];

    let boardItems = INITIAL_ITEMS.map((item) => ({ ...item, dx: 0, dy: 0 }));
    let nextId = 10;

    // Scroll settle state (.is-settled)
    if ("IntersectionObserver" in window) {
      const moodObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              moodStage.classList.add("is-settled");
              moodObs.unobserve(moodStage);
            }
          });
        },
        { threshold: 0.1 }
      );
      moodObs.observe(moodStage);
    } else {
      moodStage.classList.add("is-settled");
    }

    const applyItemTransform = (el, item) => {
      el.style.transform = `translate3d(${item.dx}px, ${item.dy}px, 0) rotate(${item.rot}deg)`;
    };

    const announceMood = (msg) => {
      if (moodLive) moodLive.textContent = msg;
    };

    const renderBoard = () => {
      moodBoard.innerHTML = "";
      boardItems.forEach((item) => {
        const card = document.createElement("article");
        card.className = "mood-item";
        card.dataset.itemId = item.id;
        card.setAttribute("aria-label", item.type === "photo" ? item.cap : item.text);
        applyItemTransform(card, item);

        if (item.type === "photo") {
          const mediaWrap = document.createElement("div");
          mediaWrap.className = "mood-item-photo";
          mediaWrap.appendChild(createBridalPhoto(item.img, 1152, 864));

          const cap = document.createElement("p");
          cap.className = "mood-item-caption";
          cap.textContent = item.cap;
          card.append(mediaWrap, cap);
        } else {
          const noteBody = document.createElement("p");
          noteBody.className = "mood-item-note-body";
          noteBody.textContent = item.text;
          card.appendChild(noteBody);
        }

        // Accessible button alternatives to dragging
        const controls = document.createElement("div");
        controls.className = "mood-item-controls";
        const nudges = [
          { label: "←", aria: "Move left", dx: -24, dy: 0 },
          { label: "↑", aria: "Move up", dx: 0, dy: -20 },
          { label: "↓", aria: "Move down", dx: 0, dy: 20 },
          { label: "→", aria: "Move right", dx: 24, dy: 0 }
        ];
        nudges.forEach((n) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mood-nudge-btn";
          btn.textContent = n.label;
          btn.setAttribute("aria-label", `${n.aria}: ${item.type === "photo" ? item.cap : item.text}`);
          btn.addEventListener("click", () => {
            item.dx = Math.max(-160, Math.min(160, item.dx + n.dx));
            item.dy = Math.max(-100, Math.min(100, item.dy + n.dy));
            applyItemTransform(card, item);
            announceMood(`Moved ${item.type === "photo" ? item.cap : "note"}.`);
          });
          controls.appendChild(btn);
        });

        card.appendChild(controls);

        // Pointer drag (direct transform updates for 60fps)
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let baseDx = 0;
        let baseDy = 0;

        card.addEventListener("pointerdown", (event) => {
          if (event.target.closest("button, a, input")) return;
          dragging = true;
          startX = event.clientX;
          startY = event.clientY;
          baseDx = item.dx;
          baseDy = item.dy;
          card.classList.add("is-dragging");
          card.setPointerCapture(event.pointerId);
        });

        card.addEventListener("pointermove", (event) => {
          if (!dragging) return;
          item.dx = Math.max(-180, Math.min(180, baseDx + (event.clientX - startX)));
          item.dy = Math.max(-120, Math.min(120, baseDy + (event.clientY - startY)));
          applyItemTransform(card, item);
        });

        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          card.classList.remove("is-dragging");
        };
        card.addEventListener("pointerup", endDrag);
        card.addEventListener("pointercancel", endDrag);

        moodBoard.appendChild(card);
      });
    };

    const setDrawerOpen = (open) => {
      if (!moodPickerDrawer || !moodAddToggle) return;
      moodAddToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        moodPickerDrawer.hidden = false;
        void moodPickerDrawer.offsetWidth;
        moodPickerDrawer.classList.add("is-open");
      } else {
        moodPickerDrawer.classList.remove("is-open");
        if (reducedMotionQuery.matches) {
          moodPickerDrawer.hidden = true;
        } else {
          window.setTimeout(() => {
            if (moodAddToggle.getAttribute("aria-expanded") === "false") {
              moodPickerDrawer.hidden = true;
            }
          }, 420);
        }
      }
    };

    if (moodAddToggle && moodPickerDrawer) {
      moodAddToggle.addEventListener("click", () => {
        const isOpen = moodAddToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!isOpen);
      });
    }

    if (moodDrawerClose) {
      moodDrawerClose.addEventListener("click", () => {
        setDrawerOpen(false);
        if (moodAddToggle) moodAddToggle.focus();
      });
    }

    moodBoard &&
      document.querySelectorAll(".mood-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const img = btn.dataset.addImg;
          const cap = btn.dataset.addCap;
          const rot = ((nextId % 5) - 2) * 2.2;
          boardItems.push({ id: `mi-${nextId++}`, type: "photo", img, cap, rot, dx: 0, dy: 0 });
          renderBoard();
          setDrawerOpen(false);
          announceMood(`Added ${cap} to moodboard.`);
        });
      });

    if (moodNoteForm && moodNoteInput) {
      moodNoteForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = moodNoteInput.value.trim();
        if (!text) {
          moodNoteInput.focus();
          return;
        }
        const rot = ((nextId % 5) - 2) * 2.0;
        boardItems.push({ id: `mi-${nextId++}`, type: "note", text, rot, dx: 0, dy: 0 });
        moodNoteInput.value = "";
        renderBoard();
        setDrawerOpen(false);
        announceMood("Pinned note to moodboard.");
      });
    }

    if (moodResetBtn) {
      moodResetBtn.addEventListener("click", () => {
        boardItems = INITIAL_ITEMS.map((item) => ({ ...item, dx: 0, dy: 0 }));
        renderBoard();
        announceMood("Moodboard reset to default layout.");
      });
    }

    renderBoard();
  }

  // -------------------------------------------------------------------------
  // 5. Phase 4: "Bride's Checklist" — 5 items, bcInvite (2× then stop), "x of 5"
  // -------------------------------------------------------------------------
  const bcSection = document.getElementById("mb-brideChecklist");
  const bcProgress = document.getElementById("bcProgress");
  const bcMeterFill = document.getElementById("bcMeterFill");
  const bcResetBtn = document.getElementById("bcResetBtn");
  const bcResults = document.getElementById("bcResults");
  const bcResultsTitle = document.getElementById("bcResultsTitle");
  const bcResultsList = document.getElementById("bcResultsList");
  const bcLive = document.getElementById("bcLive");

  if (bcSection && bcProgress && bcResults && bcResultsList) {
    const CHECKLIST_NOTES = {
      attire: "Attire — Match neckline depth and fabric tone to your heirloom necklace proportions.",
      makeup: "Makeup — Plan trial lighting alongside your earrings and maang tikka.",
      jewellery: "Jewellery — Layer choker, haram, and bangles for comfortable all-day balance.",
      poses: "Photography Poses — Capture close detail portraits of rings, jhumkas, and draping.",
      venue: "Venue — Consider brass lamps, daylight arches, or floral tones when choosing gold finish."
    };

    const items = Array.from(bcSection.querySelectorAll(".bc-item"));

    // Trigger bcInvite pulse once section enters view (runs twice via CSS then stops)
    if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
      const bcObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              bcSection.classList.add("is-invited");
              bcObs.unobserve(bcSection);
            }
          });
        },
        { threshold: 0.25 }
      );
      bcObs.observe(bcSection);
    }

    const updateChecklist = () => {
      const checkedKeys = [];
      items.forEach((label) => {
        const input = label.querySelector(".bc-checkbox");
        const isChecked = Boolean(input && input.checked);
        label.classList.toggle("is-checked", isChecked);
        if (isChecked) checkedKeys.push(input.value);
      });

      const count = checkedKeys.length;
      const total = items.length;

      // Subtle 150ms counter tick
      bcProgress.classList.add("is-ticking");
      window.setTimeout(() => {
        bcProgress.textContent = `${count} of ${total}`;
        bcProgress.classList.remove("is-ticking");
      }, 90);

      if (bcMeterFill) {
        bcMeterFill.style.transform = `scaleX(${count / total})`;
      }

      if (count > 0) {
        bcResultsTitle.textContent =
          count === total
            ? "All 5 bridal essentials selected"
            : `${count} of ${total} essentials selected`;
        bcResultsList.innerHTML = checkedKeys
          .map((key) => `<li>${CHECKLIST_NOTES[key] || key}</li>`)
          .join("");
        if (bcResults.hidden) {
          bcResults.hidden = false;
          void bcResults.offsetWidth;
          bcResults.classList.add("is-open");
        }
      } else {
        bcResults.classList.remove("is-open");
        if (reducedMotionQuery.matches) {
          bcResults.hidden = true;
        } else {
          window.setTimeout(() => {
            if (!items.some((el) => el.querySelector(".bc-checkbox")?.checked)) {
              bcResults.hidden = true;
            }
          }, 420);
        }
      }

      if (bcLive) {
        bcLive.textContent = `${count} of ${total} bridal essentials checked.`;
      }
    };

    items.forEach((label) => {
      const input = label.querySelector(".bc-checkbox");
      if (input) {
        input.addEventListener("change", updateChecklist);
      }
    });

    if (bcResetBtn) {
      bcResetBtn.addEventListener("click", () => {
        items.forEach((label) => {
          const input = label.querySelector(".bc-checkbox");
          if (input) input.checked = false;
        });
        updateChecklist();
      });
    }
  }

  // -------------------------------------------------------------------------
  // 6. Phase 5: "Bridal Bliss" — looping visual + Pause/Play + category rail
  // -------------------------------------------------------------------------
  const bbFrame = document.getElementById("bbFrame");
  const bbPauseBtn = document.getElementById("bbPauseBtn");
  const bbSlides = Array.from(document.querySelectorAll(".bb-slide"));
  const bbTiles = Array.from(document.querySelectorAll(".bb-tile"));
  const bbCapTitle = document.getElementById("bbCapTitle");
  const bbCapCopy = document.getElementById("bbCapCopy");

  if (bbFrame && bbSlides.length > 0) {
    const BB_META = [
      { title: "Wedding Heritage", copy: "Layered antique gold necklaces and emerald drops styled for the ceremony." },
      { title: "Festive 22K Gold", copy: "Broad sculpted bib necklaces paired with luminous drop earrings." },
      { title: "Natural Diamonds", copy: "Delicate brilliance crafted to catch soft evening light." },
      { title: "Silk & Gold", copy: "Traditional bridal silhouettes paired with handwoven emerald silk." }
    ];

    let bbIndex = 0;
    let bbPaused = reducedMotionQuery.matches;
    let bbInView = false;
    let bbTimer = null;

    const setBbSlide = (idx) => {
      bbIndex = (idx + bbSlides.length) % bbSlides.length;
      bbSlides.forEach((img, i) => img.classList.toggle("is-active", i === bbIndex));
      bbTiles.forEach((tile, i) => {
        const active = i === bbIndex;
        tile.classList.toggle("is-active", active);
        tile.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (bbCapTitle) bbCapTitle.textContent = BB_META[bbIndex].title;
      if (bbCapCopy) bbCapCopy.textContent = BB_META[bbIndex].copy;
    };

    const syncBbPause = () => {
      bbFrame.classList.toggle("is-loop-paused", bbPaused || userPausedAll);
      if (bbPauseBtn) {
        bbPauseBtn.setAttribute("aria-pressed", bbPaused ? "true" : "false");
        bbPauseBtn.setAttribute(
          "aria-label",
          bbPaused ? "Play Bridal Bliss loop" : "Pause Bridal Bliss loop"
        );
      }
    };

    const stopBbLoop = () => {
      if (bbTimer) {
        window.clearInterval(bbTimer);
        bbTimer = null;
      }
    };

    const startBbLoop = () => {
      stopBbLoop();
      if (bbPaused || userPausedAll || reducedMotionQuery.matches || !bbInView) return;
      bbTimer = window.setInterval(() => setBbSlide(bbIndex + 1), 3600);
    };

    if (bbPauseBtn) {
      bbPauseBtn.addEventListener("click", () => {
        bbPaused = !bbPaused;
        syncBbPause();
        if (bbPaused) stopBbLoop();
        else startBbLoop();
      });
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        syncBbPause();
        if (userPausedAll) stopBbLoop();
        else startBbLoop();
      });
    }

    bbTiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        const idx = Number(tile.dataset.bbIndex);
        if (!Number.isNaN(idx)) {
          setBbSlide(idx);
          startBbLoop();
        }
      });
    });

    if ("IntersectionObserver" in window) {
      const bbObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            bbInView = entry.isIntersecting;
            if (bbInView) startBbLoop();
            else stopBbLoop();
          });
        },
        { threshold: 0.2 }
      );
      bbObs.observe(bbFrame);
    } else {
      bbInView = true;
      startBbLoop();
    }

    syncBbPause();
  }

  // -------------------------------------------------------------------------
  // 7. Phase 6a: Community block (settling petals + 3D wax seal flip)
  // -------------------------------------------------------------------------
  const rcSection = document.getElementById("rcSection");
  const rcFlip = document.getElementById("rcFlip");
  const rcForm = document.getElementById("rcForm");
  const rcNameInput = document.getElementById("rcNameInput");
  const rcEmailInput = document.getElementById("rcEmailInput");
  const rcError = document.getElementById("rcError");
  const rcFaceFront = document.getElementById("rcFaceFront");
  const rcFaceBack = document.getElementById("rcFaceBack");
  const rcCertName = document.getElementById("rcCertName");
  const rcResetBtn = document.getElementById("rcResetBtn");
  const rcLive = document.getElementById("rcLive");

  if (rcSection) {
    if ("IntersectionObserver" in window) {
      const rcObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              rcSection.classList.add("is-settled");
              rcObs.unobserve(rcSection);
            }
          });
        },
        { threshold: 0.2 }
      );
      rcObs.observe(rcSection);
    } else {
      rcSection.classList.add("is-settled");
    }
  }

  if (rcFlip && rcForm) {
    rcFaceBack.setAttribute("inert", "");

    const setRcFlipped = (flipped) => {
      rcFlip.classList.toggle("is-flipped", flipped);
      rcFaceFront.setAttribute("aria-hidden", flipped ? "true" : "false");
      rcFaceBack.setAttribute("aria-hidden", flipped ? "false" : "true");
      if (flipped) {
        rcFaceFront.setAttribute("inert", "");
        rcFaceBack.removeAttribute("inert");
      } else {
        rcFaceBack.setAttribute("inert", "");
        rcFaceFront.removeAttribute("inert");
      }
    };

    rcForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = rcNameInput ? rcNameInput.value.trim() : "";
      const email = rcEmailInput ? rcEmailInput.value.trim() : "";
      if (!name || !email || !email.includes("@")) {
        rcError.textContent = "Please enter your name and a valid email address (demo only).";
        rcError.hidden = false;
        return;
      }
      rcError.hidden = true;
      if (rcCertName) rcCertName.textContent = name;
      setRcFlipped(true);
      if (rcLive) rcLive.textContent = `Welcome to IRAA Circle, ${name}. Demo card sealed.`;
    });

    if (rcResetBtn) {
      rcResetBtn.addEventListener("click", () => {
        setRcFlipped(false);
        if (rcLive) rcLive.textContent = "Returned to community form.";
      });
    }
  }

  // -------------------------------------------------------------------------
  // 8. Phase 6b: Contact / Store Locator tabbed card (gtFlipPageUp 680ms)
  // -------------------------------------------------------------------------
  const gtTabs = Array.from(document.querySelectorAll(".gt-tab"));
  const gtBacking = document.getElementById("gtBacking");
  const gtGrid = document.getElementById("gtGrid");
  const gtImage = document.getElementById("gtImage");
  const gtBody = document.getElementById("gtBody");
  const gtFlipSheet = document.getElementById("gtFlipSheet");
  const gtLive = document.getElementById("gtLive");

  if (gtTabs.length > 0 && gtBody) {
    const GT_DATA = {
      appointment: {
        img: "assets/panel-exchange.webp",
        alt: "Bridal specialist consultation at an IRAA boutique",
        title: "Book a Private Appointment",
        copy: "Reserve unhurried time with an IRAA bridal stylist to explore layered gold, diamond, and heirloom sets in person.",
        ctaLabel: "Schedule Demo Visit",
        ctaHref: "#saveDateSection"
      },
      expert: {
        img: "assets/diamond-test-poster.webp",
        alt: "IRAA jewellery expert examining a diamond ring under lamp light",
        title: "Talk to a Bridal Expert",
        copy: "Ask questions on carat clarity, weight balancing, and pairing traditional silhouettes with modern bridal attire.",
        ctaLabel: "Explore Traditions",
        ctaHref: "#bridesBookSection"
      },
      store: {
        img: "assets/panel-gifting.webp",
        alt: "IRAA boutique presentation box with gold bracelet",
        title: "Find an IRAA Boutique",
        copy: "Sample demo locations across India:",
        stores: [
          { name: "IRAA Flagship — Mumbai", addr: "Linking Road, Bandra West · Open 11 AM – 8:30 PM (Demo)" },
          { name: "IRAA Heritage — Bengaluru", addr: "Indiranagar 100 Feet Road · Open 11 AM – 8:30 PM (Demo)" },
          { name: "IRAA Atelier — New Delhi", addr: "South Extension Part II · Open 11 AM – 8:30 PM (Demo)" }
        ]
      }
    };

    let gtActive = "appointment";

    const renderGtContent = (key) => {
      const data = GT_DATA[key];
      if (!data) return;
      if (gtImage) {
        gtImage.src = data.img;
        gtImage.alt = data.alt;
      }

      if (data.stores) {
        const listHtml = data.stores
          .map(
            (s) =>
              `<li class="gt-store-item"><p class="gt-store-name">${s.name}</p><p class="gt-store-addr">${s.addr}</p></li>`
          )
          .join("");
        gtBody.innerHTML = `
          <h3 class="gt-body-title">${data.title}</h3>
          <p class="gt-body-copy">${data.copy}</p>
          <ul class="gt-store-list">${listHtml}</ul>
        `;
      } else {
        gtBody.innerHTML = `
          <h3 class="gt-body-title">${data.title}</h3>
          <p class="gt-body-copy">${data.copy}</p>
          <a class="gt-cta" href="${data.ctaHref}">${data.ctaLabel}</a>
        `;
      }
    };

    const switchGtTab = (key, { instant = false } = {}) => {
      if (key === gtActive || !GT_DATA[key]) return;
      gtActive = key;
      gtTabs.forEach((t) => {
        const active = t.dataset.gtTab === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (instant || reducedMotionQuery.matches || userPausedAll) {
        renderGtContent(key);
      } else {
        if (gtFlipSheet) {
          gtFlipSheet.classList.remove("is-flipping");
          void gtFlipSheet.offsetWidth;
          gtFlipSheet.classList.add("is-flipping");
        }
        if (gtBacking) {
          gtBacking.classList.remove("is-reacting");
          void gtBacking.offsetWidth;
          gtBacking.classList.add("is-reacting");
        }
        if (gtGrid) {
          gtGrid.classList.remove("is-settling");
          void gtGrid.offsetWidth;
          gtGrid.classList.add("is-settling");
        }
        window.setTimeout(() => renderGtContent(key), 180);
      }

      if (gtLive) gtLive.textContent = `Switched to ${GT_DATA[key].title}.`;
    };

    gtTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        switchGtTab(tab.dataset.gtTab, { instant: false });
      });
    });

    // Honor hash shortcut like #gtSection?tab=store
    renderGtContent("appointment");
  }
})();
