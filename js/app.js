// =====================================================================
// PAPER PRACTICE: CASE FILES - Main Game Engine & UI Controller
// Offline Modular Edition (Episode 1: Rad & Episode 2: Barclay)
// =====================================================================

(() => {
  const EPISODES = [window.EPISODE_1, window.EPISODE_2, window.EPISODE_3, window.EPISODE_4];
  const SAVE_KEY = "paper_practice_save_v2";

  // Persistent save & settings
  const defaultSave = {
    completedVisits: {}, // e.g. { "ep1_v1": true, ... }
    lastTrust: {},       // e.g. { "ep1_v1": 75, ... }
    completedEpisodes: {},
    settings: {
      bgm: true,
      bgmVol: 45,
      voices: true,
      voiceMode: "animalese",
      voiceVol: 85,
      sfx: true,
      clockAuto: true,
      sharpie: true,
      radGags: true,
      instantText: false
    },
    cheats: {
      xray: false,
      freezeClock: false,
      godTrust: false,
      unlockEval: false,
      showVisits: false,
      spriteHud: false
    }
  };

  let save = loadSave();
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultSave));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultSave)),
        ...parsed,
        settings: { ...defaultSave.settings, ...(parsed.settings || {}) },
        cheats: { ...defaultSave.cheats, ...(parsed.cheats || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultSave));
    }
  }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
  }

  // Runtime session state
  const state = {
    ep: null,
    visit: null,
    phase: "cases", // cases | prep | dialogue | choice | eval | outcome
    trust: 60,
    trustGoalReached: false,
    clockMin: 0, // 0=9:57, 1=9:58, 2=9:59, 3=10:00
    clockTimer: null,
    activeTabId: null,
    selectedFieldId: null,
    pinnedClueIds: new Set(),
    breakthroughs: [],
    waveIndex: 0,
    waveDone: new Set(),
    dialogueQueue: [],
    dialogueIndex: 0,
    backlog: [],
    hintIdx: 0,
    onDialogueDone: null,
    typingTimer: null,
    typingFullText: "",
    isTyping: false,
    evalDriver: null,
    evalFocus: null,
    wrongIdx: 0,
    toastTimer: null,
    entryTimer: null,
    walkCleanupTimer: null,
    lastKristaPose: { body: "idle_0", port: "portrait_0" },
    lastClientPose: { body: "idle_0", port: "portrait_0" }
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    screenCases: $("screen-cases"),
    screenGame: $("screen-game"),
    caseGrid: $("case-grid"),
    hudCaseTag: $("hud-case-tag"),
    hudPhasePill: $("hud-phase-pill"),
    trustWrap: $("trust-wrap"),
    trustFill: $("trust-fill"),
    trustVal: $("trust-val"),
    trustGoalLine: $("trust-goal-line"),
    trustGoalBadge: $("trust-goal-badge"),
    hudClueCount: $("hud-clue-count"),
    clockBadge: $("waiting-clock-badge"),
    clockTime: $("clock-time"),
    waitingTicker: $("waiting-ticker"),
    tickerText: $("ticker-text"),
    slotKrista: $("slot-krista"),
    spriteKrista: $("sprite-krista"),
    slotClient: $("slot-client"),
    spriteClient: $("sprite-client"),
    thoughtBubble: $("thought-bubble"),
    tbCloud: $("tb-cloud"),
    tbImg: $("tb-img"),
    stageToast: $("stage-toast"),
    btFlash: $("breakthrough-flash"),
    btTitle: $("bt-title"),
    stampSlam: $("stamp-slam"),
    stampMark: $("stamp-mark"),
    prepOverlay: $("prep-overlay"),
    prepTabs: $("prep-tabs"),
    linkBar: $("link-bar"),
    linkSelectedText: $("link-selected-text"),
    prepDocBody: $("prep-doc-body"),
    prepClueCount: $("prep-clue-count"),
    prepClockInline: $("prep-clock-inline"),
    choicePanel: $("choice-panel"),
    choiceKicker: $("choice-kicker"),
    choiceSub: $("choice-sub"),
    choiceList: $("choice-list"),
    evalOverlay: $("eval-overlay"),
    evalTitle: $("eval-title"),
    evalCluesBadge: $("eval-clues-badge"),
    evalDrivers: $("eval-drivers"),
    evalLockHint: $("eval-lock-hint"),
    evalFocuses: $("eval-focuses"),
    evalStamps: $("eval-stamps"),
    outcomeOverlay: $("outcome-overlay"),
    outcomeStampPill: $("outcome-stamp-pill"),
    outcomeHeading: $("outcome-heading"),
    outcomeVerdict: $("outcome-verdict"),
    outcomeMemos: $("outcome-memos"),
    outcomeActions: $("outcome-actions"),
    dialogueShell: $("dialogue-shell"),
    speakerRibbon: $("speaker-ribbon"),
    speakerName: $("speaker-name"),
    notepadBody: $("notepad-body"),
    dialogueText: $("dialogue-text"),
    continuePencil: $("continue-pencil"),
    portraitCircle: $("portrait-circle"),
    portraitImg: $("portrait-img"),
    modalClues: $("modal-clues"),
    modalCluesList: $("modal-clues-list"),
    modalLogList: $("modal-log-list"),
    trustGoalTip: $("trust-goal-tip"),
    modalTools: $("modal-tools"),
    toolsJumpButtons: $("tools-jump-buttons"),
    stage: $("stage"),
    stageScene: $("stage-scene"),
    debugSpriteHud: $("debug-sprite-hud"),
    modalDebug: $("modal-debug"),
    debugJumpButtons: $("debug-jump-buttons"),
    debugBgmButtons: $("debug-bgm-buttons")
  };

  // ==================== LOCKED 16:9 STAGE CAMERA ====================
  const SCENE_RATIO = 1344 / 756; // Exact aspect ratio of office_clean.jpg
  const SAFE_CENTER_X = 0.565;    // Constant framing covering left chair, right chair, and standing entry
  const SAFE_CENTER_Y = 0.48;     // Balances thought bubbles (top) & chair feet (bottom)

  function syncStageCamera() {
    const stage = el.stage;
    const scene = el.stageScene;
    if (!stage || !scene) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    if (!sw || !sh) return;

    // Constant zoom clamp so room NEVER shifts or zooms during dialogue or standing->seated transitions
    const maxH = sh / 0.86;
    const maxW = sw / 0.82;

    let sceneW, sceneH;
    if (sw / sh > SCENE_RATIO) {
      sceneW = sw;
      sceneH = sceneW / SCENE_RATIO;
      if (sceneH > maxH) {
        sceneH = maxH;
        sceneW = sceneH * SCENE_RATIO;
      }
    } else {
      sceneH = sh;
      sceneW = sceneH * SCENE_RATIO;
      if (sceneW > maxW) {
        sceneW = maxW;
        sceneH = sceneW / SCENE_RATIO;
      }
    }

    let left = (sw - sceneW) / 2;
    if (sceneW > sw) {
      left = Math.min(0, Math.max(sw - sceneW, sw * 0.5 - sceneW * SAFE_CENTER_X));
    }

    let top = (sh - sceneH) / 2;
    if (sceneH > sh) {
      top = Math.min(0, Math.max(sh - sceneH, sh * 0.5 - sceneH * SAFE_CENTER_Y));
    }

    scene.style.width = `${Math.round(sceneW)}px`;
    scene.style.height = `${Math.round(sceneH)}px`;
    scene.style.left = `${Math.round(left)}px`;
    scene.style.top = `${Math.round(top)}px`;
  }

  function initStageCamera() {
    window.addEventListener("resize", syncStageCamera);
    if (typeof ResizeObserver !== "undefined" && el.stage) {
      new ResizeObserver(syncStageCamera).observe(el.stage);
    }
    syncStageCamera();
  }

  // ==================== UTILITIES ====================
  function formatMarkdownLite(str) {
    // Escape HTML safely, then render *italics* and stage directions cleanly
    const esc = String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return esc.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function showToast(msg, kind = "", ms = 2400) {
    clearTimeout(state.toastTimer);
    el.stageToast.textContent = msg;
    el.stageToast.className = "stage-toast" + (kind ? " " + kind : "");
    el.stageToast.classList.remove("hidden");
    state.toastTimer = setTimeout(() => el.stageToast.classList.add("hidden"), ms);
  }

  function flashBreakthrough(title) {
    AudioSFX.breakthrough();
    if (state.waveIndex >= 1) AudioBGM.play("heart", 1000);
    el.btTitle.textContent = title || "BREAKTHROUGH!";
    el.btFlash.classList.remove("hidden");
    // re-trigger animation
    el.btFlash.style.animation = "none";
    void el.btFlash.offsetWidth;
    el.btFlash.style.animation = "";
    clearTimeout(state.btTimer);
    state.btTimer = setTimeout(() => el.btFlash.classList.add("hidden"), 1400);
  }

  function updateTrustGoalUI(announce = false) {
    const goal = state.visit && state.visit.trustGoal ? state.visit.trustGoal : 0;
    if (!goal) {
      el.trustGoalLine.classList.add("hidden");
      el.trustGoalBadge.classList.add("hidden");
      el.trustWrap.title = "Client Trust (hits 0% = Walkout)";
      state.trustGoalReached = false;
      return;
    }

    const reached = state.trust >= goal;
    el.trustGoalLine.style.left = goal + "%";
    el.trustGoalLine.classList.remove("hidden");
    el.trustGoalLine.classList.toggle("reached", reached);
    el.trustGoalBadge.classList.remove("hidden");
    el.trustGoalBadge.classList.toggle("reached", reached);
    el.trustGoalBadge.textContent = reached ? `★${goal}% ✓` : `★${goal}%`;
    el.trustWrap.title = `Client Trust (Yellow line at ${goal}% unlocks guarded routes; 0% = Walkout)`;

    if (reached && !state.trustGoalReached) {
      state.trustGoalReached = true;
      if (announce) {
        AudioSFX.cluePin();
        showToast(`★ Yellow line reached (${goal}% Trust)! Guarded route ready.`, "good", 2600);
      }
    } else if (!reached) {
      state.trustGoalReached = false;
    }
  }

  function setTrust(val, showDelta = false) {
    const prev = state.trust;
    const effectiveVal = save.cheats.godTrust ? 100 : val;
    state.trust = Math.max(0, Math.min(100, Math.round(effectiveVal)));
    el.trustVal.textContent = state.trust + "%";
    el.trustFill.style.width = state.trust + "%";
    el.trustFill.classList.remove("warn", "danger");
    if (state.trust <= 25) el.trustFill.classList.add("danger");
    else if (state.trust <= 50) el.trustFill.classList.add("warn");

    const goal = state.visit && state.visit.trustGoal ? state.visit.trustGoal : 0;
    const justCrossedGoal = showDelta && goal > 0 && prev < goal && state.trust >= goal;

    if (showDelta && state.trust !== prev && !justCrossedGoal) {
      const diff = state.trust - prev;
      showToast(diff > 0 ? `Trust +${diff}%` : `Trust ${diff}%`, diff > 0 ? "good" : "bad", 1800);
    }
    updateTrustGoalUI(showDelta);
  }

  function setPhase(phase) {
    state.phase = phase;
    const labels = {
      prep: "PREP DESK",
      dialogue: "IN SESSION",
      choice: "YOUR MOVE",
      eval: "EVALUATE",
      outcome: "DEBRIEF"
    };
    el.hudPhasePill.textContent = labels[phase] || phase.toUpperCase();
    el.prepOverlay.classList.toggle("hidden", phase !== "prep");
    el.choicePanel.classList.toggle("hidden", phase !== "choice");
    el.evalOverlay.classList.toggle("hidden", phase !== "eval");
    el.outcomeOverlay.classList.toggle("hidden", phase !== "outcome");
    el.dialogueShell.classList.toggle("prep-hidden", phase === "prep");
    el.clockBadge.classList.toggle("hidden", phase !== "prep");
    el.waitingTicker.classList.toggle("hidden", phase !== "prep");
    if (phase !== "dialogue") {
      el.continuePencil.classList.add("hidden");
    }
    requestAnimationFrame(syncStageCamera);
  }

  function getClientFolder() {
    return state.ep ? state.ep.speakerKey : "rad";
  }

  function applyLineVisuals(line) {
    const folder = getClientFolder();
    const speaker = line.s || "krista";

    // Thought bubble
    if (line.tb) {
      const src = line.tb.includes("/") ? `assets/${line.tb}.webp` : `assets/tng/${line.tb}.webp`;
      el.tbImg.src = src;
      // Crusher thought-bubble sprites already have their own drawn cloud border!
      el.tbCloud.classList.toggle("own-cloud", line.tb.startsWith("crusher_doc_") || line.tb.startsWith("crusher_noble_"));
      el.thoughtBubble.classList.remove("hidden");
      el.thoughtBubble.style.animation = "none";
      void el.thoughtBubble.offsetWidth;
      el.thoughtBubble.style.animation = "";
    } else {
      el.thoughtBubble.classList.add("hidden");
    }

    // Update character body sprites
    if (speaker === "krista") {
      if (line.body) state.lastKristaPose.body = line.body;
      if (line.port) state.lastKristaPose.port = line.port;
      if (line.rBody) state.lastClientPose.body = line.rBody;
      if (line.rPort) state.lastClientPose.port = line.rPort;
    } else {
      const chosenBody = (state.ep.speakerKey === "rad" && save.settings.radGags && line.altBody)
        ? line.altBody
        : (line.body || state.lastClientPose.body);
      state.lastClientPose.body = chosenBody;
      if (line.port) state.lastClientPose.port = line.port;
      if (line.kBody) state.lastKristaPose.body = line.kBody;
      if (line.kPort) state.lastKristaPose.port = line.kPort;
    }

    el.spriteKrista.src = `assets/krista/${state.lastKristaPose.body}.webp`;
    el.spriteClient.src = `assets/${folder}/${state.lastClientPose.body}.webp`;
    updateDebugSpriteHud();

    // Stand beside chair for standing_* poses; smoothly glide into chair for seated poses
    const kristaStanding = String(state.lastKristaPose.body || "").startsWith("standing_");
    const clientStanding = String(state.lastClientPose.body || "").startsWith("standing_");
    el.slotKrista.classList.remove("is-at-desk");
    el.slotKrista.classList.toggle("is-standing", kristaStanding);
    el.slotClient.classList.toggle("is-standing", clientStanding);

    // Active/inactive dimming + talk hop
    const kSpeaking = speaker === "krista";
    el.slotKrista.classList.toggle("speaking", kSpeaking);
    el.slotKrista.classList.toggle("inactive", !kSpeaking);
    el.slotClient.classList.toggle("speaking", !kSpeaking);
    el.slotClient.classList.toggle("inactive", kSpeaking);

    // Sprites stay static (no talking hop/bob)

    // Speaker ribbon & circular portrait (left for Dr. Krista, right for client)
    el.dialogueShell.classList.toggle("speaker-right", !kSpeaking);
    if (kSpeaking) {
      el.speakerName.textContent = "DR. KRISTA";
      el.speakerRibbon.className = "speaker-ribbon";
      el.portraitImg.src = `assets/krista/${state.lastKristaPose.port}.webp`;
    } else {
      el.speakerName.textContent = state.ep.shortName;
      el.speakerRibbon.className = `speaker-ribbon ${state.ep.speakerKey}`;
      el.portraitImg.src = `assets/${folder}/${state.lastClientPose.port}.webp`;
    }
    el.portraitCircle.classList.remove("pop");
    void el.portraitCircle.offsetWidth;
    el.portraitCircle.classList.add("pop");

    if (line.sfx && typeof AudioSFX[line.sfx] === "function") {
      AudioSFX[line.sfx]();
    }
  }

  // ==================== CASE SELECT SCREEN ====================
  const KEEPSAKES = {
    ep1: "🎹 Synthia Keytar Pin",
    ep2: "☕ Earl Grey Cup",
    ep3: "🏆 World's Best Boss Mug",
    ep4: "🔧 Born Free Shop Wrench"
  };

  function renderCaseSelect() {
    el.caseGrid.innerHTML = "";
    let clearedEps = 0;
    EPISODES.forEach((ep) => {
      const doneCount = ep.visits.filter((v) => save.completedVisits[`${ep.id}_v${v.num}`]).length;
      const isEpDone = !!save.completedEpisodes[ep.id];
      if (isEpDone) clearedEps++;
      const keepsake = KEEPSAKES[ep.id];
      const card = document.createElement("article");
      card.className = "case-folder";
      card.dataset.tab = ep.tabLabel;
      card.innerHTML = `
        ${isEpDone ? '<div class="folder-stamp">CLEARED</div>' : ""}
        <div class="folder-top">
          <div class="folder-avatar avatar-${ep.speakerKey}"><img src="${ep.avatar}" alt="${ep.clientName}" /></div>
          <div class="folder-meta">
            <div class="folder-origin">Episode ${ep.num} &bull; ${ep.origin}</div>
            <h2>${ep.clientName}</h2>
          </div>
        </div>
        <p class="folder-desc">${ep.summary}</p>
        ${(isEpDone && keepsake) ? `<div class="folder-keepsake">Keepsake: ${keepsake}</div>` : ""}
        ${(isEpDone || save.cheats.showVisits) ? `
        <div class="folder-visits">
          ${ep.visits.map((v) => {
            const done = !!save.completedVisits[`${ep.id}_v${v.num}`];
            return `<button class="visit-chip ${done ? "done" : ""}" data-ep="${ep.id}" data-v="${v.num}">V${v.num}${done ? " ✓" : ""}</button>`;
          }).join("")}
        </div>` : ""}
        <button class="btn-play-case" data-ep="${ep.id}" data-v="${Math.min(3, doneCount + 1)}">
          ${doneCount === 0 ? "Open Case File ▶" : doneCount >= 3 ? "Replay Episode ▶" : `Continue Visit ${doneCount + 1} ▶`}
        </button>
      `;
      el.caseGrid.appendChild(card);
    });

    const ksEl = $("keepsake-summary");
    if (ksEl) {
      ksEl.textContent = `Keepsakes: ${clearedEps}/${EPISODES.length} • Dr. Krista's Private Practice`;
    }

    // In-World Upcoming Calendar Card (Season 2 Waitlist)
    const teaser = document.createElement("article");
    teaser.className = "case-folder locked";
    teaser.dataset.tab = "PRACTICE CALENDAR • SEASON 2";
    teaser.innerHTML = `
      <div class="folder-top">
        <div class="folder-avatar folder-avatar-locked">&#128197;</div>
        <div class="folder-meta">
          <div class="folder-origin">Waitlist &bull; Upcoming</div>
          <h2>Upcoming Referrals</h2>
        </div>
      </div>
      <p class="folder-desc">Season 1 features 4 complete client arcs. New referrals are scheduled on Dr. Krista's calendar for Season 2.</p>
      <div class="folder-visits"><span class="visit-chip" style="text-align:center;cursor:default">Booked for Season 2</span></div>
    `;
    el.caseGrid.appendChild(teaser);

    el.caseGrid.querySelectorAll("[data-ep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        AudioSFX.unlock();
        AudioSFX.paper();
        startVisit(btn.dataset.ep, parseInt(btn.dataset.v, 10));
      });
    });

    clearTimeout(state.entryTimer);
    clearTimeout(state.walkCleanupTimer);
    el.screenCases.classList.add("active");
    el.screenGame.classList.remove("active");
    stopClock();
    AudioBGM.play("menu", 800);
  }

  // ==================== START VISIT ====================
  function startVisit(epId, visitNum) {
    const ep = EPISODES.find((e) => e.id === epId);
    if (!ep) return;
    const visit = ep.visits.find((v) => v.num === visitNum) || ep.visits[0];
    state.ep = ep;
    state.visit = visit;
    state.clockMin = 0;
    state.activeTabId = visit.docs[0].id;
    state.selectedFieldId = null;
    state.pinnedClueIds = new Set();
    state.breakthroughs = [];
    state.waveIndex = 0;
    state.waveDone = new Set();
    state.trustGoalReached = false;
    state.backlog = [];
    state.hintIdx = 0;
    state.evalDriver = null;
    state.evalFocus = null;
    state.lastKristaPose = { body: "idle_0", port: "portrait_0" };
    state.lastClientPose = { body: "idle_0", port: "portrait_0" };

    el.screenCases.classList.remove("active");
    el.screenGame.classList.add("active");
    el.hudCaseTag.textContent = `EP ${ep.num} • V${visit.num}/3`;
    clearTimeout(state.entryTimer);
    clearTimeout(state.walkCleanupTimer);
    el.slotClient.classList.add("hidden");
    el.slotClient.classList.remove("is-standing", "no-move-transition");
    // Place Dr. Krista behind her mahogany desk for Pre-Session Prep
    el.slotKrista.classList.add("no-move-transition");
    el.slotKrista.classList.remove("is-standing", "from-desk-walk");
    el.slotKrista.classList.add("is-at-desk");
    el.dialogueShell.classList.remove("speaker-right");
    el.thoughtBubble.classList.add("hidden");
    el.spriteKrista.src = "assets/krista/idle_2.webp";
    requestAnimationFrame(() => el.slotKrista.classList.remove("no-move-transition"));
    setTrust(visit.startTrust, false);
    updateClueCounts();
    renderPrepDesk();
    setPhase("prep");
    AudioBGM.play("prep", 750);
    startClock();
  }

  // ==================== WAITING ROOM CLOCK ====================
  const CLOCK_LABELS = ["9:57 AM", "9:58 AM", "9:59 AM", "10:00 AM"];

  function updateClockUI() {
    const idx = Math.min(3, state.clockMin);
    const lbl = CLOCK_LABELS[idx];
    el.clockTime.textContent = lbl;
    el.prepClockInline.textContent = "⏱ " + lbl;
    el.clockBadge.classList.toggle("urgent", idx >= 2);
    const tickTxt = state.visit.waitingRoom[Math.min(idx, state.visit.waitingRoom.length - 1)];
    el.tickerText.textContent = tickTxt;
  }

  function startClock() {
    stopClock();
    updateClockUI();
    state.clockTimer = setInterval(() => {
      if (state.phase !== "prep" || !save.settings.clockAuto || save.cheats.freezeClock) return;
      advanceClock(1, true);
    }, 45000); // gentle 45s per waiting-room minute so reading never feels rushed
  }

  function stopClock() {
    if (state.clockTimer) {
      clearInterval(state.clockTimer);
      state.clockTimer = null;
    }
  }

  function advanceClock(steps = 1, fromTimer = false) {
    state.clockMin = Math.min(3, state.clockMin + steps);
    updateClockUI();
    if (fromTimer && state.clockMin < 3) AudioSFX.tick();
    if (state.clockMin >= 3 && state.phase === "prep") {
      stopClock();
      AudioSFX.knock();
      callClientIn(true);
    }
  }

  // ==================== PREP DESK ENGINE ====================
  function updateClueCounts() {
    const total = state.visit ? state.visit.clues.length : 0;
    const pinned = state.pinnedClueIds.size;
    el.hudClueCount.textContent = `${pinned}/${total}`;
    el.prepClueCount.textContent = `${pinned}/${total}`;
  }

  function getFieldTextById(id) {
    for (const d of state.visit.docs) {
      for (const f of d.fields) {
        if (f.id === id) return `${f.label}: ${f.value}`;
      }
    }
    for (const r of state.ep.rulebook) {
      if (r.id === id) return `${r.code}: ${r.title}`;
    }
    return id;
  }

  function getFieldMatchedClue(fieldId) {
    for (const c of state.visit.clues) {
      if (!state.pinnedClueIds.has(c.id)) continue;
      if (c.type === "solo" && c.target === fieldId) return c;
      if ((c.type === "pair" || c.type === "rule") && c.pair.includes(fieldId)) return c;
    }
    return null;
  }

  function isFieldLockedDone(fieldId) {
    // Only lock a field once ALL clues referencing it are pinned! (Important for EP2 V3 b3_audit!)
    const related = state.visit.clues.filter((c) =>
      (c.type === "solo" && c.target === fieldId) ||
      ((c.type === "pair" || c.type === "rule") && c.pair.includes(fieldId))
    );
    if (!related.length) return false;
    return related.every((c) => state.pinnedClueIds.has(c.id));
  }

  function renderPrepDesk() {
    // Render the 3 document tabs cleanly (no separate Rules tab!)
    el.prepTabs.innerHTML = "";
    state.visit.docs.forEach((doc) => {
      const btn = document.createElement("button");
      btn.className = "prep-tab" + (state.activeTabId === doc.id ? " active" : "");
      btn.textContent = doc.tab;
      btn.addEventListener("click", () => {
        AudioSFX.paper();
        state.activeTabId = doc.id;
        renderPrepDesk();
      });
      el.prepTabs.appendChild(btn);
    });

    // Sticky amber link bar
    if (state.selectedFieldId) {
      el.linkBar.classList.remove("hidden");
      el.linkSelectedText.textContent = getFieldTextById(state.selectedFieldId);
      $("btn-flag-solo").classList.remove("hidden");
    } else {
      el.linkBar.classList.add("hidden");
    }

    // Active doc body
    el.prepDocBody.innerHTML = "";
    {
      const doc = state.visit.docs.find((d) => d.id === state.activeTabId) || state.visit.docs[0];
      const hdr = document.createElement("div");
      hdr.className = "doc-header";
      hdr.innerHTML = `<h3>${doc.title}</h3><span class="doc-sub">${doc.subtitle}</span>`;
      el.prepDocBody.appendChild(hdr);

      const list = document.createElement("div");
      list.className = "doc-fields";
      doc.fields.forEach((f) => {
        const matched = getFieldMatchedClue(f.id);
        const locked = isFieldLockedDone(f.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "doc-line";
        if (state.selectedFieldId === f.id) btn.classList.add("selected");
        if (matched && locked) {
          btn.classList.add(matched.type === "solo" ? "matched-solo" : "matched");
        }
        const xrayClue = save.cheats.xray ? state.visit.clues.find((c) => {
          if (state.pinnedClueIds.has(c.id)) return false;
          return (c.type === "solo" && c.target === f.id) || (c.pair && c.pair.includes(f.id));
        }) : null;
        if (xrayClue) btn.classList.add("xray-clue");
        let badge = "";
        if (matched) {
          const bCls = matched.type === "solo" ? "solo" : matched.type === "rule" ? "rule" : "";
          const bTxt = matched.type === "solo" ? "SOLO RED FLAG" : matched.type === "rule" ? "RULEBOOK" : "MATCHED";
          badge = `<span class="doc-line-badge ${bCls}">${bTxt}</span>`;
        } else if (xrayClue) {
          const xTxt = xrayClue.type === "solo" ? "X-RAY: SOLO" : xrayClue.type === "rule" ? "X-RAY: RULE" : "X-RAY: PAIR";
          badge = `<span class="doc-line-badge xray">${xTxt}</span>`;
        }
        btn.innerHTML = `
          <div class="doc-field-label"><span>${f.label}</span>${badge}</div>
          <div class="doc-field-val">${f.value}</div>
        `;
        btn.addEventListener("click", () => onFieldClick(f.id));
        list.appendChild(btn);
      });
      el.prepDocBody.appendChild(list);

      // Optional Chief Pizzaz Sharpie tutorial scrawl (EP1 V1 only)
      if (doc.sharpieTutorial && save.settings.sharpie && state.ep.id === "ep1" && state.visit.num === 1) {
        const note = document.createElement("div");
        note.className = "sharpie-note";
        note.textContent = doc.sharpieTutorial;
        el.prepDocBody.appendChild(note);
      }
    }
  }

  function onFieldClick(fieldId) {
    AudioSFX.unlock();
    if (isFieldLockedDone(fieldId)) {
      showToast("Already pinned to your clipboard!", "", 1400);
      return;
    }

    // No line selected yet -> select line A
    if (!state.selectedFieldId) {
      AudioSFX.select();
      state.selectedFieldId = fieldId;
      renderPrepDesk();
      return;
    }

    // Tapping same line deselects
    if (state.selectedFieldId === fieldId) {
      state.selectedFieldId = null;
      renderPrepDesk();
      return;
    }

    // Attempt to match contradicting lines across documents!
    const a = state.selectedFieldId;
    const b = fieldId;
    const found = state.visit.clues.find((c) => {
      if (state.pinnedClueIds.has(c.id)) return false;
      if (c.type === "pair") {
        return (c.pair[0] === a && c.pair[1] === b) || (c.pair[0] === b && c.pair[1] === a);
      }
      return false;
    });

    if (found) {
      state.pinnedClueIds.add(found.id);
      state.selectedFieldId = null;
      AudioSFX.cluePin();
      updateClueCounts();
      showToast(`📎 Clue Pinned: ${found.title}`, "good", 2600);
      renderPrepDesk();
    } else {
      state.selectedFieldId = null;
      AudioSFX.wrong();
      const lines = state.ep.wrongMatchLines;
      showToast(lines[state.wrongIdx % lines.length], "", 2400);
      state.wrongIdx++;
      renderPrepDesk();
    }
  }

  function onFlagSolo() {
    if (!state.selectedFieldId) return;
    const target = state.selectedFieldId;
    const found = state.visit.clues.find(
      (c) => c.type === "solo" && !state.pinnedClueIds.has(c.id) && c.target === target
    );
    if (found) {
      state.pinnedClueIds.add(found.id);
      state.selectedFieldId = null;
      AudioSFX.cluePin();
      updateClueCounts();
      showToast(`🚩 Red Flag Pinned: ${found.title}`, "good", 2800);
      renderPrepDesk();
    } else {
      state.selectedFieldId = null;
      AudioSFX.wrong();
      showToast(state.ep.wrongSoloLine, "", 2400);
      renderPrepDesk();
    }
  }

  // ==================== SESSION FLOW & DIALOGUE ENGINE ====================
  function getSessionTrackKey() {
    if (!state.visit) return "session";
    if (state.visit.num === 2) return "noir";
    if (state.visit.num >= 3) return "late";
    return "session";
  }

  function callClientIn(forced = false) {
    stopClock();
    clearTimeout(state.entryTimer);
    clearTimeout(state.walkCleanupTimer);
    state.selectedFieldId = null;
    if (!forced) AudioSFX.knock();
    AudioBGM.play(getSessionTrackKey(), 950);

    // Build Warm-Up sequence with Carryover Memory on Visit 2!
    const q = [];
    if (state.visit.forcedEntryLine) {
      q.push(state.visit.forcedEntryLine);
    }

    const w = state.visit.warmup;
    if (w.highTrustLines && w.lowTrustLines) {
      const prevTrust = save.lastTrust[`${state.ep.id}_v${state.visit.num - 1}`];
      const useHigh = prevTrust === undefined ? true : prevTrust >= 55;
      q.push(...(useHigh ? w.highTrustLines : w.lowTrustLines));
    } else if (w.lines) {
      q.push(...w.lines);
    }

    // Step 1: Close Prep Desk overlay so player sees Krista at her mahogany desk!
    setPhase("dialogue");
    el.dialogueText.innerHTML = `<span class="stage-dir">*Knock, knock... Dr. Krista sets down her chart and walks over from her desk.*</span>`;
    el.speakerName.textContent = "DR. KRISTA";
    el.speakerRibbon.className = "speaker-ribbon";
    el.dialogueShell.classList.remove("speaker-right");
    el.portraitImg.src = "assets/krista/portrait_0.webp";
    el.continuePencil.classList.add("hidden");

    // Step 2: After a quick beat at the desk, Krista glides from her desk to her greeting spot as the client enters
    state.entryTimer = setTimeout(() => {
      const firstLine = q[0] || {};
      const entersStanding = String(firstLine.body || "").startsWith("standing_");
      const kristaStartsStanding = String(firstLine.kBody || "").startsWith("standing_");

      el.slotKrista.classList.add("from-desk-walk");
      el.slotKrista.classList.remove("is-at-desk");
      el.slotKrista.classList.toggle("is-standing", kristaStartsStanding);

      el.slotClient.classList.add("no-move-transition");
      el.slotClient.classList.toggle("is-standing", entersStanding);
      el.slotClient.classList.remove("hidden");
      el.slotClient.classList.remove("enter-slide");
      void el.slotClient.offsetWidth;
      el.slotClient.classList.add("enter-slide");
      requestAnimationFrame(() => {
        el.slotClient.classList.remove("no-move-transition");
        syncStageCamera();
      });

      state.walkCleanupTimer = setTimeout(() => {
        el.slotKrista.classList.remove("from-desk-walk");
      }, 840);

      playDialogue(q, () => {
        showChoicePanel("WARM-UP EXCHANGE", "Set the tone with " + state.ep.clientName, w.choices.map((ch) => ({
          label: ch.label,
          tag: ch.tag,
          tagKind: ch.tagKind,
          onPick: () => {
            setTrust(state.trust + (ch.trustDelta || 0), true);
            playDialogue(ch.lines, () => showWave(0));
          }
        })));
      });
    }, 260);
  }

  function playDialogue(lines, onDone) {
    state.dialogueQueue = lines || [];
    state.dialogueIndex = 0;
    state.onDialogueDone = onDone || (() => {});
    setPhase("dialogue");
    showCurrentLine();
  }

  function analyzeDialogueMeta(full) {
    // Identify opening stage directions (*...*) vs inline emphasized words (*really*)
    const stageRanges = [];
    const emRanges = [];
    const re = /\*([^*]+)\*/g;
    let m;
    while ((m = re.exec(full)) !== null) {
      const inner = m[1];
      const words = inner.trim().split(/\s+/).length;
      if (m.index === 0 || words >= 4) {
        stageRanges.push([m.index, m.index + m[0].length]);
      } else {
        emRanges.push([m.index, m.index + m[0].length]);
      }
    }
    return { stageRanges, emRanges };
  }

  function getProsodyAt(full, idx, meta) {
    const ch = full[idx] || "";
    const inEm = meta.emRanges.some(([a, b]) => idx >= a && idx < b);
    // Find current word for ALL CAPS detection
    let wStart = idx, wEnd = idx;
    while (wStart > 0 && /[A-Za-z]/.test(full[wStart - 1])) wStart--;
    while (wEnd < full.length && /[A-Za-z]/.test(full[wEnd])) wEnd++;
    const word = full.slice(wStart, wEnd);
    const isCaps = word.length >= 2 && word === word.toUpperCase() && /[A-Z]/.test(word);

    // Look ahead to next sentence terminator for question rise / exclamation punch
    let endIdx = full.length - 1;
    let punct = ".";
    for (let k = idx; k < full.length; k++) {
      if (full[k] === "?" || full[k] === "!" || full[k] === ".") {
        endIdx = k;
        punct = full[k];
        break;
      }
    }
    const distToEnd = Math.max(0, endIdx - idx);
    const rise = (punct === "?" && distToEnd < 18) ? (1 - distToEnd / 18) : 0;
    const punch = inEm || (punct === "!" && distToEnd < 10);
    return { rise, punch, isCaps };
  }

  function showCurrentLine() {
    clearTimeout(state.typingTimer);
    clearInterval(state.typingTimer);
    if (state.dialogueIndex >= state.dialogueQueue.length) {
      el.thoughtBubble.classList.add("hidden");
      if (state.onDialogueDone) state.onDialogueDone();
      return;
    }
    const line = state.dialogueQueue[state.dialogueIndex];
    applyLineVisuals(line);
    const full = line.t || "";
    state.typingFullText = full;
    if (full) {
      const spkKey = line.s || "krista";
      const spkLabel = spkKey === "krista" ? "DR. KRISTA" : (state.ep ? state.ep.shortName : spkKey.toUpperCase());
      state.backlog.push({ speaker: spkLabel, isKrista: spkKey === "krista", text: full });
    }

    if (save.settings.instantText) {
      el.dialogueText.innerHTML = formatMarkdownLite(full);
      state.isTyping = false;
      el.continuePencil.classList.remove("hidden");
      return;
    }

    const speaker = line.s || "krista";
    const profile = AudioVoices.getProfile(speaker);
    const baseDelay = Math.max(18, Math.min(34, Math.round((profile.speed || 32) * 0.72)));
    const meta = analyzeDialogueMeta(full);

    state.isTyping = true;
    el.continuePencil.classList.add("hidden");
    let idx = 0;
    let spokenCount = 0;
    el.dialogueText.textContent = "";

    function stepChar() {
      if (!state.isTyping) return;
      idx++;
      if (idx >= full.length) {
        el.dialogueText.innerHTML = formatMarkdownLite(full);
        state.isTyping = false;
        el.continuePencil.classList.remove("hidden");
        return;
      }

      const ch = full[idx - 1];
      el.dialogueText.innerHTML = formatMarkdownLite(full.slice(0, idx));

      const inStage = meta.stageRanges.some(([a, b]) => (idx - 1) >= a && (idx - 1) < b);
      if (!inStage && /[a-z0-9]/i.test(ch)) {
        if (spokenCount % 2 === 0) {
          AudioVoices.speakLetter(ch, speaker, getProsodyAt(full, idx - 1, meta));
        }
        spokenCount++;
      }

      let delay = inStage ? 14 : baseDelay;
      if (!inStage) {
        if (ch === "," || ch === ";" || ch === ":") delay += 60;
        else if (ch === "." || ch === "?" || ch === "!") {
          const nextCh = full[idx];
          delay += (ch === "." && nextCh === ".") ? 55 : 130;
        }
      }
      state.typingTimer = setTimeout(stepChar, delay);
    }

    state.typingTimer = setTimeout(stepChar, 16);
  }

  function advanceDialogue() {
    AudioSFX.unlock();
    AudioVoices.unlock();
    if (state.phase !== "dialogue") return;
    if (state.isTyping) {
      clearTimeout(state.typingTimer);
      clearInterval(state.typingTimer);
      el.dialogueText.innerHTML = formatMarkdownLite(state.typingFullText);
      state.isTyping = false;
      el.continuePencil.classList.remove("hidden");
      return;
    }
    if (state.trust <= 0) {
      triggerWalkout();
      return;
    }
    state.dialogueIndex++;
    showCurrentLine();
  }

  function showChoicePanel(kicker, sub, items) {
    setPhase("choice");
    el.choiceKicker.textContent = kicker;
    el.choiceSub.textContent = sub;
    const goal = state.visit && state.visit.trustGoal ? state.visit.trustGoal : 0;
    if (goal > 0 && state.trust < goal && !save.cheats.godTrust) {
      el.trustGoalTip.textContent = `★ Yellow Line Tip: Build Trust past ${goal}% before confronting a guarded topic.`;
      el.trustGoalTip.classList.remove("hidden");
    } else {
      el.trustGoalTip.classList.add("hidden");
    }
    el.choiceList.innerHTML = "";
    items.forEach((it, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      if (it.done) btn.classList.add("done");
      else if (it.trustLocked) btn.classList.add("trust-locked");
      else if (it.isClue) btn.classList.add("clue-choice");
      else if (it.tagKind === "press") btn.classList.add("press-choice");
      btn.disabled = !!it.done;
      btn.innerHTML = `
        <span>${idx + 1}. ${it.label}</span>
        ${it.tag ? `<span class="choice-tag ${it.tagKind || ""}">${it.tag}</span>` : ""}
      `;
      btn.addEventListener("click", () => {
        AudioSFX.unlock();
        AudioSFX.select();
        it.onPick();
      });
      el.choiceList.appendChild(btn);
    });
  }

  function getResponseMinTrust(resp) {
    if (resp.minTrust) return resp.minTrust;
    if (resp.requiresTrust && state.visit && state.visit.trustGoal) return state.visit.trustGoal;
    return 0;
  }

  function getCardTrustGate(card) {
    let req = 0;
    (card.responses || []).forEach((r) => {
      const mt = getResponseMinTrust(r);
      if (mt > req) req = mt;
    });
    return req;
  }

  function showWave(wIdx) {
    state.waveIndex = wIdx;
    const waves = state.visit.waves;
    if (wIdx >= waves.length) {
      openEvaluation();
      return;
    }
    const wave = waves[wIdx];
    const items = wave.cards.map((card) => {
      const done = state.waveDone.has(card.id);
      const gate = getCardTrustGate(card);
      const met = !gate || state.trust >= gate || !!save.cheats.godTrust;
      let tag = done ? "DONE ✓" : (card.isKey ? "KEY TOPIC" : "EXPLORE");
      let tagKind = done ? "" : (card.isKey ? "key" : "gentle");
      let trustLocked = false;
      if (!done && gate > 0) {
        tag = met ? `★ READY (${gate}%)` : `★ NEED ${gate}%`;
        tagKind = met ? "trust-ok" : "trust-warn";
        trustLocked = !met;
      }
      return {
        label: card.title,
        tag,
        tagKind,
        trustLocked,
        done,
        onPick: () => openTopicCard(card)
      };
    });

    // Check if ALL cards in wave are already done -> auto-advance!
    if (items.every((it) => it.done)) {
      showWave(wIdx + 1);
      return;
    }

    const goal = state.visit.trustGoal || 0;
    const belowGoal = goal > 0 && state.trust < goal && !save.cheats.godTrust;
    const hasUngatedRemaining = wave.cards.some((c) => !state.waveDone.has(c.id) && getCardTrustGate(c) === 0);

    // Anti-softlock recovery: if every remaining card in the current wave is Trust-gated and Trust is still below the yellow line,
    // offer a grounded check-in to rebuild rapport!
    if (belowGoal && !hasUngatedRemaining) {
      items.push({
        label: `Take a quiet breather & check in with ${state.ep.clientName}`,
        tag: "BUILD TRUST",
        tagKind: "gentle",
        onPick: () => {
          setTrust(state.trust + 10, true);
          playDialogue([
            {
              s: "krista", body: "idle_7", port: "portrait_5",
              t: `"Let's pause for a second, ${state.ep.clientName.split(" ")[0]}. No paperwork, no pressure. You're doing better than you think just staying in that chair."`
            },
            {
              s: state.ep.speakerKey,
              t: "*A slow, steady exhale. Their shoulders drop an inch as the tension eases.* \"...Alright. Yeah. Appreciate you not rushing me, Doc.\""
            }
          ], () => showWave(wIdx));
        }
      });
    }

    // Add optional button to advance early once at least 2 cards are done (or 1+ card with breakthrough in Wave 1).
    // Hold the Wave 1 early-advance button if Trust is still below the yellow line and Wave 1 still has rapport cards left!
    const doneInWave = wave.cards.filter((c) => state.waveDone.has(c.id)).length;
    const holdWave1ForTrust = (wIdx === 0 && belowGoal && hasUngatedRemaining);
    if (!holdWave1ForTrust && (doneInWave >= 2 || (wIdx === 0 && state.breakthroughs.length > 0 && doneInWave >= 1))) {
      items.push({
        label: wIdx + 1 < waves.length ? "Move on to Wave 2 ▶" : "Wrap Up & Evaluate Chart ▶",
        tag: "NEXT",
        tagKind: "gentle",
        onPick: () => showWave(wIdx + 1)
      });
    }

    showChoicePanel(wave.title, wave.sub, items);
  }

  function openTopicCard(card) {
    playDialogue(card.intro, () => {
      const choices = [];
      let blockedReq = 0;

      card.responses.forEach((resp) => {
        const reqT = getResponseMinTrust(resp);
        const trustOk = !reqT || state.trust >= reqT || !!save.cheats.godTrust;

        if (resp.reqClue) {
          if (state.pinnedClueIds.has(resp.reqClue)) {
            if (reqT > 0 && !trustOk) {
              blockedReq = Math.max(blockedReq, reqT);
              choices.push({
                label: `📎 ${resp.label}`,
                tag: `⚠ NEED ${reqT}% TRUST`,
                tagKind: "trust-warn",
                trustLocked: true,
                onPick: () => playResponse(resp, card)
              });
            } else {
              choices.push({
                label: `📎 ${resp.label}`,
                tag: reqT > 0 ? `★ TRUST MET` : "RECEIPT",
                tagKind: reqT > 0 ? "trust-ok" : "clue",
                isClue: true,
                onPick: () => playResponse(resp, card)
              });
            }
          }
        } else {
          if (reqT > 0 && !trustOk) {
            blockedReq = Math.max(blockedReq, reqT);
            choices.push({
              label: resp.label,
              tag: `⚠ NEED ${reqT}% TRUST`,
              tagKind: "trust-warn",
              trustLocked: true,
              onPick: () => playResponse(resp, card)
            });
          } else {
            choices.push({
              label: resp.label,
              tag: reqT > 0 ? `★ TRUST MET` : (resp.tag || "RESPOND"),
              tagKind: reqT > 0 ? "trust-ok" : (resp.tagKind || ""),
              onPick: () => playResponse(resp, card)
            });
          }
        }
      });

      // Let players cleanly step back to build more Trust without locking the topic card
      if (blockedReq > 0) {
        choices.push({
          label: `Step back for now (build Trust past the ${blockedReq}% yellow line first)`,
          tag: "HOLD BACK",
          tagKind: "gentle",
          onPick: () => showWave(state.waveIndex)
        });
      }

      // Fallback safeguard so a player can never get soft-locked with 0 choices
      if (choices.length === 0) {
        choices.push({
          label: "\"Let's note that down and keep moving.\"",
          tag: "CONTINUE",
          tagKind: "gentle",
          onPick: () => {
            state.waveDone.add(card.id);
            showWave(state.waveIndex);
          }
        });
      }

      showChoicePanel("YOUR RESPONSE", card.title, choices);
    });
  }

  function playResponse(resp, card) {
    const reqT = getResponseMinTrust(resp);
    const trustOk = !reqT || state.trust >= reqT || !!save.cheats.godTrust;

    // Route fails when Trust is below the yellow line threshold!
    if (reqT > 0 && !trustOk) {
      AudioSFX.wrong();
      const penalty = resp.failTrustDelta !== undefined ? resp.failTrustDelta : -5;
      if (penalty) setTrust(state.trust + penalty, false);
      showToast(`⚠ Trust below ${reqT}% yellow line! Build rapport first.`, "bad", 2800);
      const failLines = resp.failLines || [
        { s: state.ep.speakerKey, t: "\"Back off, Doc. You haven't earned the right to go there with me yet.\"" }
      ];
      playDialogue(failLines, () => {
        if (state.trust <= 0) {
          triggerWalkout();
        } else {
          // Leave topic retryable once Trust is built past the yellow line
          showWave(state.waveIndex);
        }
      });
      return;
    }

    if (card) state.waveDone.add(card.id);
    if (resp.trustDelta) setTrust(state.trust + resp.trustDelta, true);
    if (resp.isBreakthrough) {
      if (!state.breakthroughs.includes(resp.btTitle || resp.label)) {
        state.breakthroughs.push(resp.btTitle || resp.label);
      }
      flashBreakthrough(resp.btTitle || "BREAKTHROUGH!");
    }
    playDialogue(resp.lines, () => {
      if (state.trust <= 0) {
        triggerWalkout();
      } else {
        showWave(state.waveIndex);
      }
    });
  }

  function triggerWalkout() {
    AudioSFX.doorSlam();
    AudioBGM.play("late", 900);
    el.slotClient.classList.add("hidden");
    el.thoughtBubble.classList.add("hidden");
    el.outcomeStampPill.textContent = "TRUST HIT 0%: WALKOUT";
    el.outcomeStampPill.className = "outcome-stamp-pill fail";
    el.outcomeHeading.textContent = `${state.ep.clientName} Walked Out!`;
    const lastLine = state.visit.eval.walkoutLines[0];
    el.outcomeVerdict.textContent = lastLine ? lastLine.t : "Pressing too hard without receipts pushed them out the door.";
    el.outcomeMemos.innerHTML = `
      <div class="memo-slip sticky">
        <div class="memo-from">Dr. Krista's Sticky Note</div>
        Push back with pinned Prep Desk receipts instead of direct presses without evidence, gentle probes keep Trust high while unlocking breakthroughs.
      </div>
    `;
    el.outcomeActions.innerHTML = `
      <button class="btn-primary-action" id="btn-retry-walkout">Retry Visit ${state.visit.num} ↻</button>
      <button class="btn-paper-outline" id="btn-walkout-home">Back to Cases</button>
    `;
    $("btn-retry-walkout").onclick = () => startVisit(state.ep.id, state.visit.num);
    $("btn-walkout-home").onclick = renderCaseSelect;
    setPhase("outcome");
  }

  // ==================== EVALUATION & RUBBER STAMP SLAM ====================
  function openEvaluation() {
    AudioBGM.play("tense", 850);
    const ev = state.visit.eval;
    const goal = state.visit.trustGoal || 0;
    const trustMet = !goal || state.trust >= goal || !!save.cheats.unlockEval || !!save.cheats.godTrust;
    const hasBreakthrough = state.breakthroughs.length > 0 || !!save.cheats.unlockEval;
    const needsGoalDriver = ev.drivers.some((d) => d.requiresTrustGoal);
    const allUnlocked = hasBreakthrough && (!needsGoalDriver || trustMet);

    el.evalTitle.textContent = `${state.ep.clientName}: Visit ${state.visit.num} Sign-Off`;
    el.evalCluesBadge.textContent = goal
      ? `📎 ${state.breakthroughs.length} Breakthrough${state.breakthroughs.length === 1 ? "" : "s"} • ★${state.trust}/${goal}%`
      : `📎 ${state.breakthroughs.length} Breakthrough${state.breakthroughs.length === 1 ? "" : "s"}`;

    if (goal && needsGoalDriver && !trustMet) {
      el.evalLockHint.textContent = `🔒 Deeper clinical read locked: build Trust past the ${goal}% yellow line and succeed on the guarded route in session.`;
    } else {
      el.evalLockHint.textContent = `🔒 Deeper clinical read locked: spring at least one receipt in session to unlock it (or choose the best match visible).`;
    }
    el.evalLockHint.classList.toggle("hidden", allUnlocked);

    el.evalDrivers.innerHTML = "";
    ev.drivers.forEach((d) => {
      const btLocked = !!d.requiresBreakthrough && !hasBreakthrough;
      const trustLocked = !!d.requiresTrustGoal && !trustMet;
      const locked = btLocked || trustLocked;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "eval-opt";
      b.disabled = locked;
      if (locked) {
        b.textContent = trustLocked
          ? `🔒 [Locked: build Trust past the ${goal}% yellow line first]`
          : `🔒 [Locked: spring a receipt in session]`;
      } else {
        b.textContent = d.text;
      }
      b.addEventListener("click", () => {
        AudioSFX.select();
        el.evalDrivers.querySelectorAll(".eval-opt").forEach((x) => x.classList.remove("picked"));
        b.classList.add("picked");
        state.evalDriver = d.id;
      });
      el.evalDrivers.appendChild(b);
    });

    el.evalFocuses.innerHTML = "";
    ev.focuses.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "eval-opt";
      b.textContent = f.text;
      b.addEventListener("click", () => {
        AudioSFX.select();
        el.evalFocuses.querySelectorAll(".eval-opt").forEach((x) => x.classList.remove("picked"));
        b.classList.add("picked");
        state.evalFocus = f.id;
      });
      el.evalFocuses.appendChild(b);
    });

    el.evalStamps.innerHTML = "";
    ev.stamps.forEach((st) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `btn-stamp ${st.cls}`;
      b.textContent = st.label;
      b.addEventListener("click", () => {
        if (!state.evalDriver || !state.evalFocus) {
          showToast("Select Driver & Clinical Focus first!", "bad", 2000);
          return;
        }
        slamStamp(st);
      });
      el.evalStamps.appendChild(b);
    });

    setPhase("eval");
  }

  function slamStamp(stampObj) {
    AudioSFX.unlock();
    AudioSFX.stamp();

    // Animate rubber stamp slam + stage screen shake
    el.stampMark.textContent = stampObj.label;
    el.stampMark.className = `stamp-mark ${stampObj.cls}`;
    el.stampSlam.classList.remove("hidden");
    el.stampMark.style.animation = "none";
    void el.stampMark.offsetWidth;
    el.stampMark.style.animation = "";

    el.stage.classList.remove("shake");
    void el.stage.offsetWidth;
    el.stage.classList.add("shake");

    setTimeout(() => {
      el.stampSlam.classList.add("hidden");
      showOutcome(stampObj);
    }, 900);
  }

  function showOutcome(stampObj) {
    const ev = state.visit.eval;
    const driverOk = ev.drivers.find((d) => d.id === state.evalDriver)?.correct;
    const focusOk = ev.focuses.find((f) => f.id === state.evalFocus)?.correct;
    const stampOk = !!stampObj.correct;
    const win = driverOk && focusOk && stampOk;

    if (win) {
      AudioSFX.fanfare();
      AudioBGM.play("heart", 900);
      save.completedVisits[`${state.ep.id}_v${state.visit.num}`] = true;
      save.lastTrust[`${state.ep.id}_v${state.visit.num}`] = state.trust;
      if (ev.isEpisodeFinale) save.completedEpisodes[state.ep.id] = true;
      persist();
    } else {
      AudioSFX.wrong();
      AudioBGM.play("late", 900);
    }

    el.outcomeStampPill.textContent = win ? `VERDICT: ${stampObj.label}: MATCH ✓` : "CHART REJECTED. RETRY";
    el.outcomeStampPill.className = "outcome-stamp-pill " + (win ? "ok" : "fail");
    el.outcomeHeading.textContent = win ? ev.winHeading : ev.failHeading;
    el.outcomeVerdict.textContent = win ? ev.winVerdict : ev.failVerdict;

    const memos = win ? ev.winMemos : ev.failMemos;
    el.outcomeMemos.innerHTML = memos.map((m) => `
      <div class="memo-slip ${m.sticky ? "sticky" : ""}">
        <div class="memo-from">${m.from}</div>
        <div>${m.text}</div>
      </div>
    `).join("");

    el.outcomeActions.innerHTML = "";
    if (win) {
      if (state.visit.num < 3) {
        const nextBtn = document.createElement("button");
        nextBtn.className = "btn-primary-action";
        nextBtn.textContent = `Start Visit ${state.visit.num + 1} ▶`;
        nextBtn.onclick = () => startVisit(state.ep.id, state.visit.num + 1);
        el.outcomeActions.appendChild(nextBtn);
      } else if (state.ep.id === "ep1") {
        const ep2Btn = document.createElement("button");
        ep2Btn.className = "btn-primary-action";
        ep2Btn.textContent = "Open Episode 2: Lt. Barclay ▶";
        ep2Btn.onclick = () => startVisit("ep2", 1);
        el.outcomeActions.appendChild(ep2Btn);
      } else if (state.ep.id === "ep2") {
        const ep3Btn = document.createElement("button");
        ep3Btn.className = "btn-primary-action";
        ep3Btn.textContent = "Open Episode 3: Michael Scott ▶";
        ep3Btn.onclick = () => startVisit("ep3", 1);
        el.outcomeActions.appendChild(ep3Btn);
      } else if (state.ep.id === "ep3") {
        const ep4Btn = document.createElement("button");
        ep4Btn.className = "btn-primary-action";
        ep4Btn.textContent = "Open Episode 4: Lip Gallagher ▶";
        ep4Btn.onclick = () => startVisit("ep4", 1);
        el.outcomeActions.appendChild(ep4Btn);
      }
      const homeBtn = document.createElement("button");
      homeBtn.className = "btn-paper-outline";
      homeBtn.textContent = "Back to Case Files";
      homeBtn.onclick = renderCaseSelect;
      el.outcomeActions.appendChild(homeBtn);
    } else {
      const retryBtn = document.createElement("button");
      retryBtn.className = "btn-primary-action";
      retryBtn.textContent = `Retry Visit ${state.visit.num} ↻`;
      retryBtn.onclick = () => startVisit(state.ep.id, state.visit.num);
      el.outcomeActions.appendChild(retryBtn);

      const homeBtn = document.createElement("button");
      homeBtn.className = "btn-paper-outline";
      homeBtn.textContent = "Back to Case Files";
      homeBtn.onclick = renderCaseSelect;
      el.outcomeActions.appendChild(homeBtn);
    }

    setPhase("outcome");
  }

  // ==================== MODALS & SETTINGS ====================
  function openModal(id) {
    $(id).classList.remove("hidden");
  }
  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  function renderCluesModal() {
    if (!state.visit) return;
    if (state.pinnedClueIds.size === 0) {
      el.modalCluesList.innerHTML = `<p style="margin:0;color:var(--ink-soft)">No clues pinned yet. Click two contradicting lines across tabs, or tap an obvious red flag / forgery and hit <strong>Flag Red Flag</strong>!</p>`;
    } else {
      el.modalCluesList.innerHTML = [...state.pinnedClueIds].map((cid) => {
        const c = state.visit.clues.find((x) => x.id === cid);
        if (!c) return "";
        const tLabel = c.type === "solo" ? "SOLO RED FLAG" : c.type === "rule" ? "RULEBOOK" : "DOC vs. DOC";
        return `
          <div class="clue-card-item ${c.type}">
            <div class="clue-card-title">${c.title}<span class="clue-card-type ${c.type}">${tLabel}</span></div>
            <div class="clue-card-desc">${c.desc}</div>
          </div>
        `;
      }).join("");
    }
    openModal("modal-clues");
  }

  function renderBacklogModal() {
    if (!state.backlog.length) {
      el.modalLogList.innerHTML = `<p style="margin:0;color:var(--ink-soft)">No session dialogue yet. Once you call the client in, every line will appear here so you can re-read anytime.</p>`;
    } else {
      el.modalLogList.innerHTML = state.backlog.map((entry) => `
        <div class="log-entry ${entry.isKrista ? "krista" : "client"}">
          <div class="log-speaker">${entry.speaker}</div>
          <div>${formatMarkdownLite(entry.text)}</div>
        </div>
      `).join("");
    }
    openModal("modal-log");
    requestAnimationFrame(() => {
      el.modalLogList.scrollTop = el.modalLogList.scrollHeight;
    });
  }

  function onPrepHint() {
    if (!state.visit) return;
    const unpinned = state.visit.clues.filter((c) => !state.pinnedClueIds.has(c.id));
    if (!unpinned.length) {
      AudioSFX.cluePin();
      showToast("All clues pinned! Ready to call them in.", "good", 2200);
      return;
    }
    const clue = unpinned[state.hintIdx % unpinned.length];
    state.hintIdx++;
    const getTabName = (fieldId) => {
      for (const d of state.visit.docs) {
        if (d.fields.some((f) => f.id === fieldId)) return d.tab;
      }
      return "the file";
    };
    AudioSFX.select();
    if (clue.type === "solo") {
      const tab = getTabName(clue.target);
      showToast(`💡 Hint: Something on "${tab}" looks forged or invalid on its own. Tap it and hit Flag Red Flag!`, "good", 4200);
    } else {
      const tabA = getTabName(clue.pair[0]);
      const tabB = getTabName(clue.pair[1]);
      if (tabA === tabB) {
        showToast(`💡 Hint: Two lines inside "${tabA}" contradict each other.`, "good", 4200);
      } else {
        showToast(`💡 Hint: Compare a claim on "${tabA}" against "${tabB}".`, "good", 4200);
      }
    }
  }

  function syncSettingsUI() {
    $("opt-bgm").checked = save.settings.bgm;
    $("opt-bgm-vol").value = save.settings.bgmVol;
    $("bgm-vol-val").textContent = `${save.settings.bgmVol}%`;
    $("bgm-now-playing").textContent = save.settings.bgm ? AudioBGM.getCurrentLabel() : "Muted";
    $("opt-voices").checked = save.settings.voices;
    $("opt-voice-mode").value = save.settings.voiceMode || "animalese";
    $("opt-voice-vol").value = save.settings.voiceVol;
    $("voice-vol-val").textContent = `${save.settings.voiceVol}%`;
    $("opt-sfx").checked = save.settings.sfx;
    $("opt-clock-auto").checked = save.settings.clockAuto;
    $("opt-sharpie").checked = save.settings.sharpie;
    $("opt-rad-gags").checked = save.settings.radGags;
    $("opt-instant-text").checked = save.settings.instantText;
    AudioSFX.setEnabled(save.settings.sfx);
    AudioVoices.setEnabled(save.settings.voices);
    AudioVoices.setMode(save.settings.voiceMode);
    AudioVoices.setVolume(save.settings.voiceVol / 100);
    AudioBGM.setVolume(save.settings.bgmVol / 100);
    AudioBGM.setEnabled(save.settings.bgm);

    el.toolsJumpButtons.innerHTML = "";
    EPISODES.forEach((ep) => {
      ep.visits.forEach((v) => {
        const b = document.createElement("button");
        b.className = "btn-jump";
        b.textContent = `EP${ep.num} V${v.num}`;
        b.onclick = () => {
          closeModal("modal-tools");
          startVisit(ep.id, v.num);
        };
        el.toolsJumpButtons.appendChild(b);
      });
    });
  }

  // ==================== WIRE UP EVENTS ====================
  function toggleMusicQuick() {
    AudioSFX.unlock();
    if (!save.settings.bgm) {
      save.settings.bgm = true;
      AudioBGM.setEnabled(true);
      persist();
    } else if (AudioBGM.isWaitingUnlock()) {
      AudioBGM.unlock();
    } else {
      save.settings.bgm = false;
      AudioBGM.setEnabled(false);
      persist();
    }
  }

  $("btn-home").addEventListener("click", () => { AudioSFX.paper(); renderCaseSelect(); });
  $("btn-music-hud").addEventListener("click", toggleMusicQuick);
  $("btn-log-hud").addEventListener("click", () => { AudioSFX.paper(); renderBacklogModal(); });
  $("btn-clues-hud").addEventListener("click", () => { AudioSFX.paper(); renderCluesModal(); });
  $("btn-prep-clues").addEventListener("click", () => { AudioSFX.paper(); renderCluesModal(); });
  $("btn-prep-hint").addEventListener("click", onPrepHint);
  $("btn-tools").addEventListener("click", () => { syncSettingsUI(); openModal("modal-tools"); });
  $("btn-open-tools-home").addEventListener("click", () => { syncSettingsUI(); openModal("modal-tools"); });
  $("btn-open-note-home").addEventListener("click", () => { AudioSFX.paper(); openModal("modal-note"); });
  $("btn-music-home").addEventListener("click", toggleMusicQuick);
  $("btn-flag-solo").addEventListener("click", onFlagSolo);
  $("btn-link-cancel").addEventListener("click", () => { state.selectedFieldId = null; renderPrepDesk(); });
  $("btn-call-in").addEventListener("click", () => { AudioSFX.unlock(); AudioBGM.unlock(); callClientIn(false); });
  el.notepadBody.addEventListener("click", advanceDialogue);

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); });
  });

  // Settings toggles
  [["opt-bgm", "bgm"], ["opt-voices", "voices"], ["opt-sfx", "sfx"], ["opt-clock-auto", "clockAuto"], ["opt-sharpie", "sharpie"], ["opt-rad-gags", "radGags"], ["opt-instant-text", "instantText"]].forEach(([id, key]) => {
    $(id).addEventListener("change", (e) => {
      save.settings[key] = e.target.checked;
      if (key === "sfx") AudioSFX.setEnabled(e.target.checked);
      if (key === "voices") AudioVoices.setEnabled(e.target.checked);
      if (key === "bgm") {
        AudioBGM.setEnabled(e.target.checked);
        $("bgm-now-playing").textContent = e.target.checked ? AudioBGM.getCurrentLabel() : "Muted";
      }
      if (key === "sharpie" && state.phase === "prep") renderPrepDesk();
      persist();
    });
  });

  $("opt-voice-mode").addEventListener("change", (e) => {
    save.settings.voiceMode = e.target.value;
    AudioVoices.setMode(e.target.value);
    AudioVoices.speakLetter("a", state.ep ? state.ep.speakerKey : "krista", { punch: true });
    persist();
  });

  $("opt-voice-vol").addEventListener("input", (e) => {
    const val = parseInt(e.target.value, 10);
    save.settings.voiceVol = val;
    $("voice-vol-val").textContent = `${val}%`;
    AudioVoices.setVolume(val / 100);
    persist();
  });

  $("opt-bgm-vol").addEventListener("input", (e) => {
    const val = parseInt(e.target.value, 10);
    save.settings.bgmVol = val;
    $("bgm-vol-val").textContent = `${val}%`;
    AudioBGM.setVolume(val / 100);
    persist();
  });

  function updateMusicStatusUI(status) {
    const np = $("bgm-now-playing");
    const homeBtn = $("btn-music-home");
    const hudBtn = $("btn-music-hud");
    if (np) {
      if (!status.enabled) np.textContent = "Muted";
      else if (status.waitingUnlock) np.textContent = `${status.label} (click to start)`;
      else np.textContent = status.label;
    }
    if (homeBtn) {
      homeBtn.classList.toggle("needs-click", status.enabled && status.waitingUnlock);
      if (!status.enabled) homeBtn.textContent = "🔇 Music: Off";
      else if (status.waitingUnlock) homeBtn.textContent = "🎵 Click to Start Music";
      else homeBtn.textContent = "🎵 Music: On";
    }
    if (hudBtn) {
      hudBtn.classList.toggle("muted", !status.enabled);
      hudBtn.textContent = status.enabled ? "🎵" : "🔇";
      hudBtn.title = status.enabled ? "Mute Background Music" : "Unmute Background Music";
    }
  }
  AudioBGM.onStatus(updateMusicStatusUI);

  $("btn-reset-save").addEventListener("click", () => {
    localStorage.removeItem(SAVE_KEY);
    save = loadSave();
    syncSettingsUI();
    closeModal("modal-tools");
    showToast("Saved progress reset!", "", 1800);
    renderCaseSelect();
  });

  // ==================== SECRET DEBUG / CHEAT MENU ====================
  function updateDebugSpriteHud() {
    if (!el.debugSpriteHud) return;
    if (!save.cheats.spriteHud || !state.ep) {
      el.debugSpriteHud.classList.add("hidden");
      return;
    }
    const folder = getClientFolder();
    el.debugSpriteHud.textContent = `Krista: ${state.lastKristaPose.body} (${state.lastKristaPose.port}) | ${folder}: ${state.lastClientPose.body} (${state.lastClientPose.port})`;
    el.debugSpriteHud.classList.remove("hidden");
  }

  function syncDebugUI() {
    $("cheat-xray").checked = !!save.cheats.xray;
    $("cheat-freeze-clock").checked = !!save.cheats.freezeClock;
    $("cheat-god-trust").checked = !!save.cheats.godTrust;
    $("cheat-unlock-eval").checked = !!save.cheats.unlockEval;
    $("cheat-show-visits").checked = !!save.cheats.showVisits;
    $("cheat-sprite-hud").checked = !!save.cheats.spriteHud;

    el.debugJumpButtons.innerHTML = "";
    EPISODES.forEach((ep) => {
      ep.visits.forEach((v) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn-jump";
        b.textContent = `EP${ep.num} V${v.num}`;
        b.onclick = () => {
          dismissWelcomeCover();
          closeModal("modal-debug");
          startVisit(ep.id, v.num);
        };
        el.debugJumpButtons.appendChild(b);
      });
    });

    el.debugBgmButtons.innerHTML = "";
    Object.entries(AudioBGM.TRACKS).forEach(([key, tr]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn-dbg-bgm";
      b.textContent = `▶ ${tr.label}`;
      b.onclick = () => {
        if (!save.settings.bgm) {
          save.settings.bgm = true;
          AudioBGM.setEnabled(true);
          persist();
        }
        AudioBGM.play(key, 450);
      };
      el.debugBgmButtons.appendChild(b);
    });
  }

  function openDebugModal() {
    AudioSFX.cluePin();
    syncDebugUI();
    openModal("modal-debug");
  }

  // Cheat toggle listeners
  [
    ["cheat-xray", "xray"],
    ["cheat-freeze-clock", "freezeClock"],
    ["cheat-god-trust", "godTrust"],
    ["cheat-unlock-eval", "unlockEval"],
    ["cheat-show-visits", "showVisits"],
    ["cheat-sprite-hud", "spriteHud"]
  ].forEach(([id, key]) => {
    $(id).addEventListener("change", (e) => {
      save.cheats[key] = e.target.checked;
      persist();
      if (key === "xray" && state.phase === "prep") renderPrepDesk();
      if (key === "godTrust" && e.target.checked && state.visit) setTrust(100, false);
      if (key === "unlockEval" && state.phase === "eval") openEvaluation();
      if (key === "showVisits" && el.screenCases.classList.contains("active")) renderCaseSelect();
      if (key === "spriteHud") updateDebugSpriteHud();
    });
  });

  // One-click cheat action buttons
  $("dbg-pin-all").addEventListener("click", () => {
    if (!state.visit) { showToast("Enter a visit first!", "", 1600); return; }
    state.visit.clues.forEach((c) => state.pinnedClueIds.add(c.id));
    updateClueCounts();
    if (state.phase === "prep") renderPrepDesk();
    AudioSFX.cluePin();
    showToast(`📎 Pinned all ${state.visit.clues.length} clues!`, "good", 1800);
  });

  $("dbg-add-bt").addEventListener("click", () => {
    if (!state.visit) { showToast("Enter a visit first!", "", 1600); return; }
    state.breakthroughs.push("DEBUG_BREAKTHROUGH");
    AudioSFX.breakthrough();
    if (state.phase === "eval") openEvaluation();
    showToast(`✨ Breakthroughs: ${state.breakthroughs.length}`, "good", 1800);
  });

  $("dbg-trust-100").addEventListener("click", () => {
    if (!state.visit) { showToast("Enter a visit first!", "", 1600); return; }
    setTrust(100, false);
    AudioSFX.cluePin();
    showToast("💚 Trust set to 100%", "good", 1600);
  });

  $("dbg-trust-0").addEventListener("click", () => {
    if (!state.visit) { showToast("Enter a visit first!", "", 1600); return; }
    save.cheats.godTrust = false;
    $("cheat-god-trust").checked = false;
    persist();
    closeModal("modal-debug");
    setTrust(0, false);
    triggerWalkout();
  });

  $("dbg-skip-eval").addEventListener("click", () => {
    if (!state.visit) { showToast("Enter a visit first!", "", 1600); return; }
    stopClock();
    clearTimeout(state.typingTimer);
    clearInterval(state.typingTimer);
    state.isTyping = false;
    closeModal("modal-debug");
    openEvaluation();
  });

  $("dbg-unlock-all").addEventListener("click", () => {
    EPISODES.forEach((ep) => {
      ep.visits.forEach((v) => { save.completedVisits[`${ep.id}_v${v.num}`] = true; });
      save.completedEpisodes[ep.id] = true;
    });
    persist();
    AudioSFX.fanfare();
    closeModal("modal-debug");
    renderCaseSelect();
    showToast("📂 All episodes & visits marked cleared!", "good", 2000);
  });

  // 5-tap secret mobile/mouse trigger on Title Badge & HUD Episode Tag
  function wireFiveTap(elem) {
    if (!elem) return;
    let taps = 0;
    let timer = null;
    elem.addEventListener("click", () => {
      taps++;
      clearTimeout(timer);
      if (taps >= 5) {
        taps = 0;
        openDebugModal();
      } else {
        timer = setTimeout(() => { taps = 0; }, 1200);
      }
    });
  }
  wireFiveTap($("title-badge"));
  wireFiveTap(el.hudCaseTag);

  // One-click Welcome Cover (cleanly unlocks browser audio on enter)
  function dismissWelcomeCover() {
    const cover = $("welcome-cover");
    if (!cover || cover.classList.contains("hidden")) return;
    cover.classList.add("fade-out");
    setTimeout(() => cover.classList.add("hidden"), 360);
  }
  $("btn-open-practice").addEventListener("click", () => {
    AudioSFX.unlock();
    AudioSFX.paper();
    AudioBGM.play("menu", 650);
    dismissWelcomeCover();
  });

  // Keyboard shortcuts + Secret rolling "debug" code buffer
  let debugKeyBuf = "";
  window.addEventListener("keydown", (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    const inInput = tag === "INPUT" || tag === "TEXTAREA";

    if (!inInput && e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) {
      debugKeyBuf = (debugKeyBuf + e.key.toLowerCase()).slice(-8);
      if (debugKeyBuf.endsWith("debug")) {
        debugKeyBuf = "";
        openDebugModal();
        return;
      }
    }

    if (e.key === "Escape") {
      document.querySelectorAll(".modal:not(.hidden)").forEach((m) => m.classList.add("hidden"));
      if (state.phase === "prep" && state.selectedFieldId) {
        state.selectedFieldId = null;
        renderPrepDesk();
      }
      return;
    }
    if (!el.modalDebug.classList.contains("hidden")) return;
    if (state.phase === "dialogue" && (e.code === "Space" || e.key === "Enter")) {
      e.preventDefault();
      advanceDialogue();
    } else if (state.phase === "choice" && ["1", "2", "3", "4", "5"].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const btns = el.choiceList.querySelectorAll(".choice-btn:not(:disabled)");
      if (btns[idx]) btns[idx].click();
    }
  });

  // Boot!
  AudioSFX.setEnabled(save.settings.sfx);
  AudioVoices.setEnabled(save.settings.voices);
  AudioVoices.setMode(save.settings.voiceMode);
  AudioVoices.setVolume(save.settings.voiceVol / 100);
  AudioBGM.setVolume(save.settings.bgmVol / 100);
  AudioBGM.setEnabled(save.settings.bgm);
  initStageCamera();
  renderCaseSelect();
})();
