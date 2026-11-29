/* ==========================================================================
   Affordance Anything — Interactive Website Controller
   Zero dependencies · Static GitHub Pages ready
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Toast Utility
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* Placeholder link handler for upcoming arXiv / Code / Dataset URLs */
  document.querySelectorAll('[data-coming-soon]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(el.getAttribute('data-coming-soon') || 'Link coming soon with the arXiv release.');
    });
  });

  /* ------------------------------------------------------------------------
     2. Scroll Progress & Sticky Nav Scrollspy
     ------------------------------------------------------------------------ */
  const progressEl = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    if (progressEl && maxScroll > 0) {
      progressEl.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
    const y = window.scrollY + 120;
    let activeId = sections[0]?.id || '';
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. Hero Voiced Demo Video + Live 9-Chapter Quick-Jump Bar
     ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById('heroDemoVideo');
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));

  if (heroVideo && chapterBtns.length) {
    chapterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = parseFloat(btn.dataset.time || '0');
        heroVideo.currentTime = t;
        heroVideo.play().catch(() => {});
      });
    });

    function syncChapters() {
      const t = heroVideo.currentTime;
      let activeIdx = 0;
      for (let i = 0; i < chapterBtns.length; i++) {
        const start = parseFloat(chapterBtns[i].dataset.time || '0');
        if (t >= start - 0.15) activeIdx = i;
      }
      chapterBtns.forEach((btn, idx) => btn.classList.toggle('active', idx === activeIdx));
    }
    heroVideo.addEventListener('timeupdate', syncChapters);
    heroVideo.addEventListener('seeked', syncChapters);

    const watchDemoBtn = document.getElementById('watchDemoBtn');
    if (watchDemoBtn) {
      watchDemoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => heroVideo.play().catch(() => {}), 350);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Interactive Dynamic Real-Robot Affordance Gallery (6 Tasks + Live Stages)
     ------------------------------------------------------------------------ */
  const DYNAMIC_TASKS = [
    {
      id: 'oven',
      title: 'Put Potato into Oven & Close Door',
      shortTag: '4-Stage Bimanual',
      instruction: 'Open the oven door, place the brown round potato inside the oven, then close the oven door.',
      video: 'assets/videos/dyn_oven.mp4',
      sideBySide: true,
      stages: [
        { start: 0.0, end: 4.5, action: 'Open', arm: 'left', query: 'Open oven door handle' },
        { start: 4.5, end: 7.5, action: 'Pick', arm: 'right', query: 'Pick brown round potato' },
        { start: 7.5, end: 10.6, action: 'Place', arm: 'right', query: 'Place inside oven rack' },
        { start: 10.6, end: 14.9, action: 'Close', arm: 'left', query: 'Close open oven door' }
      ]
    },
    {
      id: 'juice',
      title: 'Pour Orange Juice into Black Mug',
      shortTag: 'Grasp → Pour',
      instruction: 'Pick up the transparent orange juice bottle and pour juice smoothly into the black mug.',
      video: 'assets/videos/dyn_juice.mp4',
      sideBySide: true,
      stages: [
        { start: 0.0, end: 1.8, action: 'Pick', arm: 'left', query: 'Pick orange juice bottle' },
        { start: 1.8, end: 13.4, action: 'Pour', arm: 'left', query: 'Pour into black mug opening' }
      ]
    },
    {
      id: 'water',
      title: 'Wash Cutting Board under Running Water',
      shortTag: 'Dynamic Target',
      instruction: 'Pick up the beige cutting board on the counter and rinse it under the running faucet stream.',
      video: 'assets/videos/dyn_water.mp4',
      sideBySide: false,
      stages: [
        { start: 0.0, end: 4.6, action: 'Pick', arm: 'right', query: 'Pick beige cutting board' },
        { start: 4.6, end: 10.5, action: 'Wash', arm: 'right', query: 'Wash under running water stream' }
      ]
    },
    {
      id: 'cup_bin',
      title: 'Pick Drink Cup & Place into Blue Bin',
      shortTag: 'Grasp → Receiving',
      instruction: 'Pick up the drink cup on the white table and place it inside the blue bin opening.',
      video: 'assets/videos/dyn_cup_bin.mp4',
      sideBySide: true,
      stages: [
        { start: 0.0, end: 4.5, action: 'Pick', arm: 'left', query: 'Pick drink cup on table' },
        { start: 4.5, end: 8.4, action: 'Place', arm: 'left', query: 'Place into blue bin opening' }
      ]
    },
    {
      id: 'wipe_fridge',
      title: 'Wipe Refrigerator Door with Cloth',
      shortTag: 'Tool → Surface',
      instruction: 'Grasp the blue cleaning cloth and wipe the vertical white refrigerator door surface.',
      video: 'assets/videos/dyn_wipe_fridge.mp4',
      sideBySide: true,
      stages: [
        { start: 0.0, end: 1.6, action: 'Pick', arm: 'right', query: 'Grasp blue cleaning cloth' },
        { start: 1.6, end: 8.2, action: 'Wipe', arm: 'right', query: 'Wipe white refrigerator door' }
      ]
    },
    {
      id: 'kettle_bowl',
      title: 'Pour from Green Kettle into Small Bowl',
      shortTag: 'Part → Pour Rim',
      instruction: 'Grasp the green kettle by its handle and pour into the small receiving bowl on the table.',
      video: 'assets/videos/dyn_kettle_bowl.mp4',
      sideBySide: true,
      stages: [
        { start: 0.0, end: 3.5, action: 'Pick', arm: 'left', query: 'Pick green kettle handle' },
        { start: 3.5, end: 14.6, action: 'Pour', arm: 'left', query: 'Pour into small bowl opening' }
      ]
    }
  ];

  const dynVideo = document.getElementById('dynamicPlayer');
  const dynTitle = document.getElementById('dynTaskTitle');
  const dynInstr = document.getElementById('dynTaskInstr');
  const dynTimeline = document.getElementById('dynStageTimeline');
  const dynSbsLabels = document.getElementById('dynSbsLabels');
  const dynPlayToggle = document.getElementById('dynPlayToggle');
  const legendLeftRow = document.getElementById('legendLeftRow');
  const legendRightRow = document.getElementById('legendRightRow');
  const speedBtns = Array.from(document.querySelectorAll('.speed-btn'));
  const taskCards = Array.from(document.querySelectorAll('.task-card'));

  let currentTask = DYNAMIC_TASKS[0];
  let currentRate = 1.0;

  function fmtTime(sec) {
    return `${sec.toFixed(1)}s`;
  }

  function renderStagePills(task) {
    if (!dynTimeline) return;
    dynTimeline.innerHTML = '';
    task.stages.forEach((st, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `stage-pill arm-${st.arm}`;
      btn.dataset.idx = String(idx);
      const armLabel = st.arm === 'left' ? 'Left Arm' : 'Right Arm';
      btn.innerHTML = `
        <div class="stage-pill-top">
          <span>Stage ${idx + 1} · ${st.action}</span>
          <span class="arm-badge ${st.arm}">${armLabel}</span>
        </div>
        <div class="stage-pill-query">“${st.query}”</div>
        <div class="stage-pill-time">${fmtTime(st.start)} – ${fmtTime(st.end)}</div>
      `;
      btn.addEventListener('click', () => {
        if (!dynVideo) return;
        dynVideo.currentTime = st.start + 0.05;
        dynVideo.play().catch(() => {});
        syncDynamicStage();
      });
      dynTimeline.appendChild(btn);
    });
  }

  function syncDynamicStage() {
    if (!dynVideo || !dynTimeline) return;
    const t = dynVideo.currentTime;
    let activeIdx = 0;
    for (let i = 0; i < currentTask.stages.length; i++) {
      if (t >= currentTask.stages[i].start - 0.05) activeIdx = i;
    }
    const pills = dynTimeline.querySelectorAll('.stage-pill');
    pills.forEach((pill, i) => pill.classList.toggle('active', i === activeIdx));

    const activeArm = currentTask.stages[activeIdx]?.arm;
    if (legendLeftRow && legendRightRow) {
      legendLeftRow.classList.toggle('highlighted-left', activeArm === 'left');
      legendRightRow.classList.toggle('highlighted-right', activeArm === 'right');
    }
  }

  function loadDynamicTask(taskId, autoplay = true) {
    const found = DYNAMIC_TASKS.find((t) => t.id === taskId) || DYNAMIC_TASKS[0];
    currentTask = found;
    if (dynTitle) dynTitle.textContent = found.title;
    if (dynInstr) dynInstr.textContent = found.instruction;
    if (dynSbsLabels) {
      dynSbsLabels.classList.toggle('single-view', !found.sideBySide);
    }
    taskCards.forEach((c) => c.classList.toggle('active', c.dataset.task === found.id));
    renderStagePills(found);

    if (dynVideo) {
      const currentSrc = dynVideo.getAttribute('src');
      if (currentSrc !== found.video) {
        dynVideo.setAttribute('src', found.video);
        dynVideo.load();
      }
      dynVideo.playbackRate = currentRate;
      if (autoplay) {
        dynVideo.play().catch(() => {});
      }
      syncDynamicStage();
    }
  }

  if (dynVideo) {
    dynVideo.addEventListener('timeupdate', syncDynamicStage);
    dynVideo.addEventListener('seeked', syncDynamicStage);
    dynVideo.addEventListener('play', () => {
      if (dynPlayToggle) dynPlayToggle.textContent = 'Pause';
    });
    dynVideo.addEventListener('pause', () => {
      if (dynPlayToggle) dynPlayToggle.textContent = 'Play';
    });
    if (dynPlayToggle) {
      dynPlayToggle.addEventListener('click', () => {
        if (dynVideo.paused) dynVideo.play().catch(() => {});
        else dynVideo.pause();
      });
    }
    speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentRate = parseFloat(btn.dataset.speed || '1');
        dynVideo.playbackRate = currentRate;
        speedBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    taskCards.forEach((card) => {
      card.addEventListener('click', () => loadDynamicTask(card.dataset.task, true));
    });
    loadDynamicTask('oven', true);
  }

  /* ------------------------------------------------------------------------
     5. Reusable Segmented Tabs (Qualitative Figures & Benchmarks)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = Array.from(group.querySelectorAll('.tab-btn[data-target]'));
    const panels = Array.from(group.querySelectorAll('.tab-panel'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        buttons.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        panels.forEach((p) => p.classList.toggle('active', p.id === targetId));
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Click-to-Zoom Figure Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCap) lightboxCap.textContent = caption || alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (!img) return;
      openLightbox(img.src, img.alt, el.dataset.caption || img.alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ------------------------------------------------------------------------
     7. One-Click BibTeX Copy
     ------------------------------------------------------------------------ */
  const copyBibBtn = document.getElementById('copyBibBtn');
  const bibtexCode = document.getElementById('bibtexCode');
  const jumpBibBtn = document.getElementById('jumpBibBtn');

  async function copyBibtex() {
    if (!bibtexCode) return;
    const text = bibtexCode.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (copyBibBtn) {
      copyBibBtn.classList.add('copied');
      copyBibBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBibBtn.classList.remove('copied');
        copyBibBtn.textContent = 'Copy BibTeX';
      }, 2000);
    }
    showToast('BibTeX copied to clipboard.');
  }

  if (copyBibBtn) copyBibBtn.addEventListener('click', copyBibtex);
  if (jumpBibBtn) {
    jumpBibBtn.addEventListener('click', () => {
      setTimeout(() => copyBibtex(), 450);
    });
  }

  /* ------------------------------------------------------------------------
     8. Viewport Auto-Pause for Looping Background Videos (Battery & Smoothness)
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const autoVideos = document.querySelectorAll('video[data-autoplay-visible]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { threshold: 0.2 }
    );
    autoVideos.forEach((v) => io.observe(v));
  }
})();
