import type { ThemeManifest } from "@venore/theme-sdk";

export const knightsManifest: ThemeManifest = {
  key: "knights",
  name: "Knights",
  version: "0.1.0",
  themeContractVersion: "7.0.0",
  // A marca usa o logo real do site (brand.logoUrl de contexts/settings), via PlatformBrand.
  brandAesthetics: { mode: "svg", size: 100, scrolledSize: 80, position: "left", color: "#a12b28" },
  colorModes: ["light", "dark"],
};
