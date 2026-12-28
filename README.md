# Paper Practice: Case Files. Offline Playable Prototype (Episodes 1 & 2)

A cozy, sharp-eyed therapy desk mystery game featuring **Dr. Krista**, **Episode 1: Det. Rad Cunningham** (*Moonbeam City* Edition), and **Episode 2: Lt. Reginald Barclay** (*Star Trek: TNG* Edition).

## How to Play
1. **Unzip** this folder anywhere on your computer.
2. **Double-click `index.html`** to launch immediately in Firefox, Chrome, Edge, or Safari. **no server, no build step, and no PNG loader required!** Every sprite and background loads automatically from `assets/`.
   - *(Optional: To host it on GitHub Pages, just push this folder to a repo root and enable Pages.)*

## What's Inside
- **`index.html` / `style.css`**. Mockup-matched terracotta clipboard + cream lined spiral notepad dialogue box, overlapping die-cut circular portraits, metallic clip, spiral rings, bobbing yellow pencil continue cue, full-bleed warm mahogany therapy office, and responsive desktop + mobile portrait layout.
- **`js/audio.js`**. Built-in Web Audio SFX engine (paper rustles, clue pin chime, wrong-match thud, waiting-room clock tick, door knock, speaker-specific typewriter blips, Starfleet commbadge chirp chime, rubber-stamp slam, and fanfare).
- **`js/data_ep1.js`**. Complete 3-visit **Episode 1: Det. Rad Cunningham** (*"The Try-Hard & The Golden Boy"*, *"Neon Mirrors & Glass Blocks"*, *"Off the Scoreboard"*).
- **`js/data_ep2.js`**. Complete 3-visit **Episode 2: Lt. Reginald Barclay** (*"Holodeck Program 9"*, *"Mr. Broccoli"*, *"The Muted Commbadge"*) with all **29 TNG thought-bubble sprites** wired onto their exact dialogue beats.
- **`js/app.js`**. Combined V2 Prep Desk engine (**Clean Decoys** + **9:57 → 10:00 AM Waiting Room Clock & Impatience Ticker** + **Mixed Red Flags: DOC vs. DOC, SOLO RED FLAG, and Gold Clinic Protocol Rulebook** + **Toggleable Pizzaz Sharpie Visit 1 Tutorial Hint**), Trust meter (0% = Walkout), Evidence-Locked Diagnosis, Stamp Slam, Carryover Memory, localStorage progress saving, and Quick-Jump Playtest buttons inside **Tools**.
- **`assets/` (231 optimized images):**
  - `assets/bg/office_clean.jpg`. UI-free clean mahogany office background
  - `assets/krista/`, 48 transparent RGBA poses across 6 sheets (portraits, idle, action/stamp, props, standing, reactions)
  - `assets/rad/`, 104 transparent RGBA poses across 11 classic sheets + 2 bonus gag-prop sheets (`Synthia` keytar, `EXCELLENCE` cert, `#1 COP` mug, toggleable in Settings!)
  - `assets/barclay/`, 40 matched white-eye seated poses + 8 circular bust portraits
  - `assets/tng/`, 29 transparent TNG crew & Holodeck thought-bubble sprites

## Controls & Shortcuts
- **Prep Desk:** Tap any field line to select it, then tap a conflicting line on another tab (**DOC vs. DOC**), tap **Flag Solo Forgery** on a tampered line (**SOLO RED FLAG**), or open the gold **Rules** tab and tap a **Protocol** (**RULEBOOK CHECK**).
- **Dialogue:** Click the notepad, or press **Space / Enter** to skip typing / advance.
- **Choices:** Click any button or press **1–4**.
- **Escape:** Close open modals or cancel a selected line.
