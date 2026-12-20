# ORV Interactive Reader — Design System & Architecture Specification

**Omniscient Reader's Viewpoint (ORV) Interactive Reader** is a mobile-first, anime-inspired, and game-hud-infused web novel reading experience. It treats the original Korean web novel text by Sing Shong as 100% immutable and authoritative, while wrapping it in a presentation layer with three distinct reading experiences: **Novel Mode**, **Cinematic Mode**, and **Interactive Mode**.

---

## 🌌 1. Visual Identity & Brand Philosophy

### 1.1 Core Design Pillars
1. **Immutable Source Text**: Zero modification, rewriting, or editorial alterations to the original text. All formatting tags (`<!>`, `<@>`, `+`, `<#>`, `<img>`, etc.) are converted into typed AST nodes rendered deterministically.
2. **Star Stream Immersion**: Atmospheric holographic HUDs, celestial stardust particles, dokkaebi live stream badges, and glowing RPG windows.
3. **Edge-to-Edge Mobile First**: Full display cutout / notch adaptation (Galaxy S25 Ultra, iPhone, Pixel), AMOLED `#000000` black, and true fullscreen PWA capabilities.
4. **Adaptive Customization**: 8 hand-tuned palettes, fine-grained typography controls (size, line height, width, fonts), and 3 immersive reading modes.

### 1.2 Brand Assets & Emblems
| Asset | File Path | Usage |
|---|---|---|
| **Official ORV Logo** | `/orv-logo.png`, `/orv-logo.webp` | Hero header, navigation drawer, PWA splash branding |
| **OD Stigma Emblem** | `/od-stigma.webp` | Centered chapter header ornament with ambient starlight glow |
| **PWA Maskable Icon** | `/icon512_maskable.png` | 512×512 circular safe-zone icon for Android WebAPK launchers |
| **PWA Launcher Icon** | `/icon512_rounded.png`, `/icon192.png` | High-res full bleed home screen launcher icons |
| **Apple Touch Icon** | `/apple-touch-icon.png` | 180×180 iOS Safari home screen bookmark icon |
| **Favicon** | `/favicon.ico` | Multi-resolution (16/32/48/64px) browser tab favicon |

---

## 🎨 2. Color System & Theme Tokens

The reader includes 8 carefully calibrated reading themes, from pitch-black OLED to gentle paper parchment:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ORV COLOR PALETTE TOKENS                        │
├───────────────────┬──────────────┬──────────────┬──────────────────────┤
│ Theme Name        │ Background   │ Primary Text │ Accent Glow / Border │
├───────────────────┼──────────────┼──────────────┼──────────────────────┤
│ 🌑 OLED Black     │ #000000      │ #F1F5F9      │ #38BDF8 (Sky 400)    │
│ 🌌 Star Stream    │ #060A14      │ #E2E8F0      │ #0EA5E9 (Cyan Glow)  │
│ 🔮 Midnight       │ #04050A      │ #E2E8F0      │ #6366F1 (Indigo Glow)│
│ 📜 Dark Sepia     │ #16120E      │ #DED6CA      │ #F59E0B (Amber Gold) │
│ 📖 Paper Light    │ #F7F3E8      │ #221F1D      │ #B45309 (Warm Ink)   │
│ 🪻 Lavender       │ #100C19      │ #F3E8FF      │ #A855F7 (Purple Aura)│
│ 🌲 Forest         │ #07110D      │ #ECFDF5      │ #10B981 (Emerald)    │
│ ☀️ Pure Light     │ #FFFFFF      │ #0F172A      │ #0284C7 (Classic Sky)│
└───────────────────┴──────────────┴──────────────┴──────────────────────┘
```

### Semantic Accent Colors
- **Star Stream Blue**: `#38BDF8` (Sky 400), `#0284C7` (Sky 600) — System alerts, skill notifications, reader badges.
- **Constellation Gold**: `#FBBF24` (Amber 400), `#F59E0B` (Amber 500) — Constellation true voice, superchats, coin rewards.
- **Outer God Void**: `#A855F7` (Purple 500), `#E11D48` (Rose 600) — Eldritch speech, unknowable horrors.
- **Dokkaebi Stream Red**: `#F43F5E` (Rose 500) — Live broadcast status beacons, critical failure warnings.
- **Pure Steel Silver**: `#94A3B8` (Slate 400) — Quotation corner brackets, secondary UI controls.

---

## 🔤 3. Typography & Layout Architecture

### 3.1 Type Families
- **Serif (Default)**: `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`
  - Used for rich prose narration, novel excerpts, dialogue, and constellation voices.
- **Sans (Modern)**: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
  - Used for application controls, chapter titles, drawer navigation, and settings.
- **Monospace (Terminal)**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
  - Used for scenario mission logs, channel IDs (`#BI-7623`), reading progress percentages, and skill levels.

### 3.2 Dynamic Typography Sliders
- **Font Size**: `14px` to `32px` (Default: `18px`, step `1px`).
- **Line Height**: `1.4x` to `2.4x` (Default: `1.85x`, step `0.1x`).
- **Content Max Width**: `540px` to `920px` (Default: `720px`, step `20px`).

---

## 🎭 4. Three Distinct Reading Modes

```mermaid
graph TD
    User([Reader / User]) --> ModeSelect{Select Reading Mode}
    ModeSelect -->|Novel Mode| Novel[📖 Novel Mode<br/>• Minimal focus<br/>• Clean Light-Novel layout<br/>• Static system blocks]
    ModeSelect -->|Cinematic Mode| Cinematic[🌌 Cinematic Mode<br/>• Ambient drifting starlight particles<br/>• Double-bordered blue RPG window<br/>• Golden starlight bracket voice]
    ModeSelect -->|Interactive Mode| Interactive[🎮 Interactive Mode<br/>• Live Dokkaebi Broadcast HUD<br/>• Celestial Superchats with coin sound<br/>• Interactive Scenario Mission Checklist<br/>• Color-coded Character Dialogue Badges]
```

### 4.1 Mode Matrix

| Feature | 📖 Novel Mode | 🌌 Cinematic Mode | 🎮 Interactive Mode |
|---|---|---|---|
| **Ambience & Canvas** | Clean flat background | 60fps canvas stardust particles & soft glow | Live Star Stream grid scanlines & HUD |
| **Live Stream Header** | Hidden | Hidden | Floating `#BI-7623 Channel [LIVE]` with viewer flux |
| **System Message (`<!>`)** | Plain text / subtle italic | Glowing cyan-blue left border bar | Holographic skill activation card with Lv. Max badge |
| **System Window (`+`)** | Compact box | Authentic double-bordered Star Stream RPG window | Interactive Scenario Terminal with checkable tasks |
| **Constellation (`<@>`)** | Bracketed text | Golden starlight shimmer card with side brackets | Celestial Superchat donation card + Web Audio coin chime |
| **Character Dialogue** | Clean typography | Subtle chat container | Avatar badges (Dokja, Joonghyuk, Sooyoung, Bihyung) |
| **Sound Synthesis** | Muted | Muted | Interactive Web Audio sci-fi chimes & coin sounds |

---

## 🧱 5. Block Component Specifications

### 5.1 System Message Block (`SystemMessageBlock.tsx`)
- **Tag**: `<!> [Message Text]`
- **Visuals**:
  - Left border: `border-l-[3px] border-sky-400`
  - Background: `bg-sky-950/20` with rounded right corners.
  - Interactive variant: Holographic skill activation badge with `Zap` icon and level pill.

### 5.2 System Window / Scenario Block (`SystemWindowBlock.tsx`)
- **Tag**: `+ ... +`
- **Visuals (Cinematic / Novel)**:
  - Gradient: `bg-gradient-to-br from-[#2778df] via-[#1d63c9] to-[#1950aa]`
  - Double Inset Borders: Outer 2px solid white (`inset-[5px]`), inner 1px light border (`inset-[9px]`).
  - Drop Shadow: `shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(37,99,235,0.4)]`
- **Visuals (Interactive)**:
  - Terminal card with scanlines, active mission status, and checkable task items (`☐ Kill one or more living things`).

### 5.3 Constellation Voice & Superchat (`ConstellationBlock.tsx`)
- **Tag**: `<@> [Speech / Sponsorship]`
- **Visuals (Cinematic / Novel)**:
  - Shimmering golden text with side bracket borders (`border-amber-400/80 rounded-l` / `rounded-r`).
- **Visuals (Interactive)**:
  - Superchat donation card with bouncing coin icon, `+100 Coins` badge, and audio chime trigger on tap.

### 5.4 Quote Block (`QuoteBlock.tsx`)
- **Tag**: `<&> [Quotation text]`
- **Visuals**:
  - Classic corner brackets: Top-left `border-t-2 border-l-2 border-slate-400/70` and bottom-right `border-b-2 border-r-2 border-slate-400/70`.
  - Italicized serif typography with right-aligned author citation.

### 5.5 Illustration Block (`IllustrationBlock.tsx`)
- **Tag**: `<img>[filename.jpg][Caption]`
- **Visuals**:
  - Embedded image with rounded 16px corners, subtle border, and ambient shadow.
  - Hover / tap full-view button (`Maximize2` icon).
  - Tap opens full-screen backdrop-blur lightbox zoom modal.

### 5.6 Character Dialogue Badges (`DialogueBlock.tsx`)
- **Tag**: `–Speaker: "Dialogue"` or `Speaker: "Dialogue"`
- **Character Roster**:
  - 🔵 **Kim Dokja**: Star Stream Blue (`[Kim Dokja • Reader]`, `BookOpen` icon)
  - 🔴 **Yoo Joonghyuk**: Regressor Crimson (`[Yoo Joonghyuk • Regressor]`, `Crown` icon)
  - 🟣 **Han Sooyoung**: Void Purple (`[Han Sooyoung • Writer / Prophet]`, `Zap` icon)
  - 🟢 **Yoo Sangah**: Emerald (`[Yoo Sangah • Incarnation]`, `User` icon)
  - ⚪ **Lee Hyunsung**: Pure Steel (`[Lee Hyunsung • Pure Steel Shield]`, `Shield` icon)
  - 🟠 **Jung Heewon**: Judge Flame (`[Jung Heewon • Judge of Apocalypse]`, `Flame` icon)
  - 🟡 **Bihyung**: Streamer Gold (`[Bihyung • Dokkaebi Streamer]`, `Crown` icon)
  - 🩵 **tls123**: Author Cyan (`[tls123 • Author]`, `BookOpen` icon)

---

## 📱 6. Mobile, PWA & Camera Notch Engineering

### 6.1 Display Cutout & Notch Adaptation
```
┌────────────────────────────────────────────────────────┐
│ [  (Camera Punch Hole / Notch)  ]                      │ ← env(safe-area-inset-top)
│                                                        │
│  ← Back    Ch 3: Ep. 1 – Starting the Paid...   🔖 ☰ ⚙ │ ← Adaptive Fixed Header
├────────────────────────────────────────────────────────┤
│                                                        │
│                     [ OD STIGMA ]                      │ ← Dynamic Content Margin
│                                                        │
│          Ch 3: Ep. 1 – Starting the Paid Service, II   │
│                                                        │
│  The novel text scrolls edge-to-edge behind the notch  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

1. **Header Safe Area**: `padding-top: max(env(safe-area-inset-top, 0px), 0.75rem)` keeps the back button, title, and tools cleanly below the punch hole.
2. **Main Canvas Clearance**: `padding-top: calc(max(env(safe-area-inset-top, 0px), 0.75rem) + 4.75rem)`.
3. **PWA Display Mode**: `"display": "fullscreen"` and `"display_override": ["fullscreen", "standalone"]` removes the OS status bar boundary on Android WebAPK.
4. **Theme Color Enforcement**: Explicit `<meta name="theme-color" content="#000000">` and `color-scheme: dark` prevents light system bars on Android Light Mode devices.

---

## 🔊 7. Web Audio Synthesizer (`sound.ts`)

Pure client-side Web Audio API synthesis requiring zero audio assets or network downloads:
- **System Notification Arpeggio**: Ascending triad `D5 (587Hz)` → `A5 (880Hz)` → `D6 (1174Hz)` with smooth exponential decay.
- **Constellation Coin Chime**: Dual harmony `B5 (987Hz)` + `E6 (1318Hz)` triangle wave chime.
