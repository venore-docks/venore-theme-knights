import { generateHueRotationPalettes, THEME_HUE_PRESETS } from "@venore/theme-sdk/palettes";

// Ponto de partida aproxima o carmesim do bloco base de theme.css — presets alternativos que o
// admin pode escolher em /admin/settings/brand, girando o matiz a partir daqui.
export const KNIGHTS_COLOR_PALETTES = generateHueRotationPalettes(
  {
    light: {
      primary: "oklch(0.46 0.19 20)",
      primaryForeground: "oklch(0.98 0.006 20)",
      accent: "oklch(0.86 0.03 45)",
      accentForeground: "oklch(0.26 0.02 30)",
      ring: "oklch(0.46 0.17 20)",
    },
    dark: {
      primary: "oklch(0.56 0.17 20)",
      primaryForeground: "oklch(0.97 0.006 20)",
      accent: "oklch(0.32 0.025 40)",
      accentForeground: "oklch(0.92 0.015 50)",
      ring: "oklch(0.56 0.15 20)",
    },
  },
  THEME_HUE_PRESETS,
);
