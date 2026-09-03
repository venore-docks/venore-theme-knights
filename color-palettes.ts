import { generateHueRotationPalettes, THEME_HUE_PRESETS } from "@venore/theme-sdk/palettes";

export const KNIGHTS_COLOR_PALETTES = generateHueRotationPalettes(
  {
    light: {
      primary: "oklch(0.32 0.02 265)",
      primaryForeground: "oklch(0.96 0.004 260)",
      accent: "oklch(0.5 0.19 25)",
      accentForeground: "oklch(0.97 0.02 25)",
      ring: "oklch(0.5 0.19 25)",
    },
    dark: {
      primary: "oklch(0.86 0.01 260)",
      primaryForeground: "oklch(0.18 0.014 265)",
      accent: "oklch(0.58 0.2 25)",
      accentForeground: "oklch(0.97 0.02 25)",
      ring: "oklch(0.58 0.2 25)",
    },
  },
  THEME_HUE_PRESETS,
);
