export const brandColours = [
  { token: "ink", name: "Midnight", hex: "#142B48", use: "Headings and actions" },
  { token: "gold", name: "Old gold", hex: "#D8B571", use: "Accents on midnight" },
  { token: "paper", name: "Ivory", hex: "#F8F5EF", use: "Warm backgrounds" },
  { token: "clay", name: "Red sandstone", hex: "#904B39", use: "Links and labels" },
];

export const interfaceColours = [
  { token: "white", name: "White", hex: "#FFFFFF", use: "Logo and form surfaces" },
  { token: "line", name: "Limestone", hex: "#D9D8D3", use: "Rules and dividers" },
  { token: "muted", name: "Slate", hex: "#526070", use: "Secondary text" },
  { token: "focus", name: "Blue", hex: "#1969AB", use: "Keyboard focus" },
  { token: "success", name: "Jade", hex: "#22664F", use: "Confirmation" },
  { token: "warning", name: "Ochre", hex: "#855509", use: "Caution" },
  { token: "error", name: "Garnet", hex: "#A52B37", use: "Validation errors" },
  { token: "night", name: "Dusk", hex: "#051638", use: "Image overlays" },
];

export const layout = { maxWidth: 1248, tablet: 768, desktop: 1024 };
export const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96];
export const motion = { feedback: 150, reveal: 320 };

export const themeVariables = {
  ...Object.fromEntries(
    [...brandColours, ...interfaceColours].map(({ token, hex }) => [`--${token}`, hex])
  ),
  ...Object.fromEntries(spacing.map(size => [`--space-${size}`, `${size}px`])),
  "--container-max": `${layout.maxWidth}px`,
  "--feedback": `${motion.feedback}ms`,
  "--reveal": `${motion.reveal}ms`,
};
