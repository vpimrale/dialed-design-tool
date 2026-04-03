import { StylePresetConfig } from "./types";

export const STYLE_PRESETS: StylePresetConfig[] = [
  {
    id: "calligram",
    label: "Calligram",
    description:
      "Ji Lee-inspired word art where letterforms compose the visual meaning",
    icon: "✦",
    systemPromptSuffix:
      "in the style of Ji Lee calligrams — letters forming the shape of the word's meaning, black and white, bold hand-drawn typography, artistic and conceptual",
  },
  {
    id: "mosaic",
    label: "Mosaic Type",
    description:
      "Letters built from mosaic tiles, geometric fragments, or pixel grids",
    icon: "◈",
    systemPromptSuffix:
      "with mosaic typography — letters constructed from small geometric tiles, colorful mosaic fragments, textured and tactile, Mediterranean or Byzantine aesthetic",
  },
  {
    id: "vintage-phone",
    label: "Vintage Phone",
    description:
      "Retro rotary dial aesthetic, warm tones, analog textures",
    icon: "☏",
    systemPromptSuffix:
      "in a vintage rotary phone aesthetic — warm amber tones, cream and brown palette, retro dial graphics, analog grain texture, 1960s telephone company design language",
  },
  {
    id: "minimal-premium",
    label: "Minimal Premium",
    description:
      "Clean Swiss-style design, generous whitespace, refined type",
    icon: "◻",
    systemPromptSuffix:
      "in a minimal premium style — Swiss design principles, clean sans-serif typography, generous whitespace, monochromatic with one accent color, refined and elegant",
  },
];

export const FORMAT_OPTIONS = [
  { value: "square" as const, label: "Square (1:1)", w: 1024, h: 1024 },
  { value: "portrait" as const, label: "Portrait (4:5)", w: 1024, h: 1280 },
  { value: "landscape" as const, label: "Landscape (16:9)", w: 1280, h: 720 },
  { value: "banner" as const, label: "Banner (3:1)", w: 1500, h: 500 },
];
