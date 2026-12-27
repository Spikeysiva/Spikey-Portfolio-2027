# Spikey Selected Features Bundle

Included files only (ready to copy into your React + Vite + Tailwind CSS v4 project):

```
src/
  components/
    ThemeSwitch.tsx            # Bouncy Sun/Moon dark mode switch (imports ../utils/sound)
    JourneyRibbon.tsx          # Background-free upright flowing ribbon anchored to JOURNEY Y
    FlowingCurveRibbon.tsx     # Optional filled figure-8 looping ribbon variant
    RedPillarPrintSection.tsx  # Minimal black / gunmetal / Signal Red vertical pillar style
  utils/
    sound.ts                   # Tactile Web Audio synthesizer (click, hover, flip, tone switch)
  styles/
    dark-theme-tokens.css      # Tailwind v4 @custom-variant dark tokens + marquee keyframes
```

## 1. Install Dependencies
```bash
npm install motion lucide-react
```

## 2. Import Dark Mode Tokens
Paste or `@import "./styles/dark-theme-tokens.css";` in your global CSS right after `@import "tailwindcss";`.

## 3. Toggle Dark Mode & Sound in `App.tsx`
```tsx
import { useEffect, useState } from "react";
import { ThemeSwitch } from "./components/ThemeSwitch";
import { isSoundEnabled, playClick, setSoundEnabled } from "./utils/sound";

// Dark mode state
const [themeMode, setThemeMode] = useState<"light" | "dark">(() =>
  window.localStorage.getItem("spikey-theme") === "dark" ? "dark" : "light"
);

useEffect(() => {
  document.documentElement.classList.toggle("dark", themeMode === "dark");
  window.localStorage.setItem("spikey-theme", themeMode);
}, [themeMode]);

// Optional global button click sound (respects data-sound-custom="true")
useEffect(() => {
  const onClick = (e: MouseEvent) => {
    const btn = (e.target as HTMLElement | null)?.closest("button, [role='button']");
    if (!btn || btn.getAttribute("data-sound-custom") === "true") return;
    playClick();
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}, []);

// Sound toggle state
const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
const toggleSound = () => {
  const next = !soundOn;
  setSoundEnabled(next);
  setSoundOn(next);
  if (next) playClick();
};

// Switch component
<ThemeSwitch
  themeMode={themeMode}
  onToggle={() => setThemeMode((prev) => (prev === "dark" ? "light" : "dark"))}
/>
```

## 4. Journey Ribbon & Red Pillar Print Section
- Render `<JourneyRibbon>{/* your milestone cards */}</JourneyRibbon>` directly below your `JOURNEY` heading with `pb-0` on the heading and `pt-0` on the section.
- Render `<RedPillarPrintSection items={yourItems} onInspect={(item) => ...} />` and pass each item's `image` URL to drop in your project images.
