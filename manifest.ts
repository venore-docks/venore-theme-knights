import type { ThemeManifest } from "@venore/theme-sdk";

export const knightsManifest: ThemeManifest = {
  key: "knights",
  name: "Knights",
  version: "2.0.0",
  themeContractVersion: "7.0.0",
  // A marca usa o logo real do site (brand.logoUrl de contexts/settings), via PlatformBrand. Cor
  // aproxima o carmesim de --primary no modo claro (referência visual do tema).
  brandAesthetics: { mode: "svg", size: 100, scrolledSize: 84, position: "left", color: "oklch(0.46 0.19 20)" },
  colorModes: ["light", "dark"],
};
