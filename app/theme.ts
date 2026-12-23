// Single source for the APCON themes. Each palette has light and dark tokens.
// Gradients are composed from these tokens in globals.css, so every palette gets them.

type Tokens = {
  bg: string; surface: string; raised: string; text: string; muted: string; line: string;
  brand: string; brandDeep: string; brandSoft: string; accent: string; accentDeep: string;
  peacock: string; onBrand: string; onAccent: string; night: string; glow: string;
};

export type Palette = { id: string; name: string; note: string; light: Tokens; dark: Tokens };

export const palettes: Palette[] = [
  {
    id: "cobalt",
    name: "Royal Blue",
    note: "The blue of the APCON lettering, on white. Recommended.",
    light: { bg: "#FFFFFF", surface: "#FFFFFF", raised: "#EFF4FF", text: "#14264F", muted: "#4C5D85", line: "#D5E0F7", brand: "#1F57D0", brandDeep: "#1746B0", brandSoft: "#DCE7FF", accent: "#E3B04B", accentDeep: "#8A5F0C", peacock: "#0E7C86", onBrand: "#FFFFFF", onAccent: "#2A1D02", night: "#1D4699", glow: "#5B8CFF" },
    dark: { bg: "#142A5C", surface: "#1A3370", raised: "#213D82", text: "#F2F6FF", muted: "#BFCDEE", line: "#355299", brand: "#A9C4FF", brandDeep: "#2356C0", brandSoft: "#274690", accent: "#F0C466", accentDeep: "#E3B04B", peacock: "#7FD6D6", onBrand: "#10265A", onAccent: "#2A1D02", night: "#1D4699", glow: "#5B8CFF" },
  },
  {
    id: "azure",
    name: "Sky Blue",
    note: "Lighter and airier, closer to a clear Agra morning.",
    light: { bg: "#FFFFFF", surface: "#FFFFFF", raised: "#ECF7FE", text: "#12324A", muted: "#496579", line: "#CDE5F4", brand: "#0B73B8", brandDeep: "#0A629E", brandSoft: "#D5EEFC", accent: "#E3B04B", accentDeep: "#8A5F0C", peacock: "#0E7C86", onBrand: "#FFFFFF", onAccent: "#2A1D02", night: "#17639A", glow: "#4DB5F0" },
    dark: { bg: "#12374F", surface: "#174463", raised: "#1D5276", text: "#F0F9FF", muted: "#BAD6E6", line: "#2F6485", brand: "#9BD8FA", brandDeep: "#0C6CAD", brandSoft: "#1F5577", accent: "#F0C466", accentDeep: "#E3B04B", peacock: "#7FD6D6", onBrand: "#0D3049", onAccent: "#2A1D02", night: "#17639A", glow: "#4DB5F0" },
  },
  {
    id: "peacock",
    name: "Peacock",
    note: "The teal of the feather in the mark, on white.",
    light: { bg: "#FFFFFF", surface: "#FFFFFF", raised: "#EAF7F6", text: "#10383B", muted: "#48686A", line: "#CBE6E4", brand: "#0B7A7F", brandDeep: "#09686D", brandSoft: "#D3F0EE", accent: "#E3B04B", accentDeep: "#8A5F0C", peacock: "#1F57D0", onBrand: "#FFFFFF", onAccent: "#2A1D02", night: "#146468", glow: "#35B8B3" },
    dark: { bg: "#123F43", surface: "#174D52", raised: "#1D5C61", text: "#EFFBFA", muted: "#B9DAD8", line: "#2F6E73", brand: "#90E0DB", brandDeep: "#0B7479", brandSoft: "#1F5F64", accent: "#F0C466", accentDeep: "#E3B04B", peacock: "#A9C4FF", onBrand: "#0D3538", onAccent: "#2A1D02", night: "#146468", glow: "#35B8B3" },
  },
  {
    id: "sandstone",
    name: "Sandstone",
    note: "The red stone of Agra Fort, for a warmer reading.",
    light: { bg: "#FFFFFF", surface: "#FFFFFF", raised: "#FCF2EE", text: "#43241C", muted: "#7A5A51", line: "#F0D9D1", brand: "#B2482F", brandDeep: "#9A3B25", brandSoft: "#F9E0D8", accent: "#E3B04B", accentDeep: "#8A5F0C", peacock: "#1F57D0", onBrand: "#FFFFFF", onAccent: "#2A1D02", night: "#8C3B28", glow: "#E88A6F" },
    dark: { bg: "#4A271E", surface: "#5A3126", raised: "#6B3B2E", text: "#FFF6F2", muted: "#E8CCC2", line: "#85503F", brand: "#FFBCA6", brandDeep: "#B94C32", brandSoft: "#6E3D30", accent: "#F0C466", accentDeep: "#E3B04B", peacock: "#A9C4FF", onBrand: "#43221A", onAccent: "#2A1D02", night: "#8C3B28", glow: "#E88A6F" },
  },
];

export const typeSets = [
  { id: "agra", name: "Agra", display: "Eczar", body: "Mukta", note: "Both drawn by Indian designers. Sturdy, scholarly and close to the logo lettering. Recommended." },
  { id: "modern", name: "Modern", display: "Manrope", body: "Source Sans 3", note: "The first proposal. Clear and neutral." },
  { id: "editorial", name: "Editorial", display: "Playfair Display", body: "DM Sans", note: "High-contrast serif, more ceremonial." },
  { id: "geometric", name: "Geometric", display: "Sora", body: "Plus Jakarta Sans", note: "Wide and contemporary." },
];

// One stylesheet for all pairings. Browsers fetch font files only for the faces in use.
export const fontStylesheet = "https://fonts.googleapis.com/css2?" + [
  "family=Manrope:wght@600;700;800", "family=Source+Sans+3:wght@400;600;700",
  "family=Playfair+Display:wght@600;700;800", "family=DM+Sans:wght@400;500;700",
  "family=Eczar:wght@500;600;700;800", "family=Mukta:wght@400;600;700",
  "family=Sora:wght@600;700;800", "family=Plus+Jakarta+Sans:wght@400;600;700",
].join("&") + "&display=swap";

export const statusColours = [
  { token: "focus", name: "Focus", hex: "#2F6FEB", use: "Keyboard focus ring" },
  { token: "success", name: "Jade", hex: "#1F7A5A", use: "Confirmation" },
  { token: "warning", name: "Ochre", hex: "#9A6206", use: "Caution" },
  { token: "error", name: "Garnet", hex: "#B42B3A", use: "Validation errors" },
];

export const layout = { maxWidth: 1280, tablet: 768, desktop: 1024 };
export const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];
export const motion = { feedback: 160, reveal: 900 };
export const defaults = { palette: "cobalt", type: "agra", mode: "light" } as const;
export const themeStorageKey = "apcon-theme-v2";

const kebab = (name: string) => name.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase());
const declarations = (tokens: Tokens) =>
  Object.entries(tokens).map(([key, value]) => `--${kebab(key)}:${value};`).join("");

export function themeCss() {
  const colours = palettes.map(({ id, light, dark }) =>
    `[data-palette="${id}"]{${declarations(light)}}[data-palette="${id}"][data-mode="dark"]{${declarations(dark)}}`).join("");
  const type = typeSets.map(({ id, display, body }) =>
    `[data-type="${id}"]{--font-display:"${display}";--font-body:"${body}";}`).join("");
  const fixed = [
    ...statusColours.map(({ token, hex }) => `--${token}:${hex};`),
    ...spacing.map(size => `--space-${size}:${size}px;`),
    `--container-max:${layout.maxWidth}px;--feedback:${motion.feedback}ms;--reveal:${motion.reveal}ms;`,
  ].join("");
  return `:root{${fixed}}${colours}${type}`;
}

// Runs before first paint so the stored theme never flashes.
export const themeBootScript = `(function(){var d=document.documentElement,s={};try{s=JSON.parse(localStorage.getItem("${themeStorageKey}")||"{}")}catch(e){}
d.dataset.palette=s.palette||"${defaults.palette}";d.dataset.type=s.type||"${defaults.type}";
d.dataset.mode=s.mode||"${defaults.mode}";d.classList.add("js")})()`;
