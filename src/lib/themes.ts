// Theme list for the switcher. Colours live in globals.css; `swatch` is only the preview dots.
export const themes = [
  { id: "dark", label: "Midnight", hint: "Moonlit night", swatch: ["#060b17", "#7cc4ff", "#dbe7f7"] },
  { id: "light", label: "Daylight", hint: "Blue sky & clouds", swatch: ["#d9ecfb", "#0369a1", "#0ea5e9"] },
  { id: "cyber", label: "Cyber", hint: "Acid neon", swatch: ["#050505", "#c6ff00", "#ff2bd6"] },
  { id: "vapor", label: "Vaporwave", hint: "Retro pink", swatch: ["#140a24", "#ff71ce", "#01cdfe"] },
  { id: "matcha", label: "Matcha", hint: "Soft & calm", swatch: ["#f3f0e4", "#4d7c0f", "#c2410c"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const DEFAULT_THEME: ThemeId = "dark";
export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before first paint: re-applies the saved theme so there is no flash.
// Unknown values are ignored, so a stale or tampered localStorage entry can't break the page.
export const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(${JSON.stringify(
  themes.map((t) => t.id),
)}.indexOf(t)>-1)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
