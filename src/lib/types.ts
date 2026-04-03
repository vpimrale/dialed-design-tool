export type StylePreset =
  | "calligram"
  | "mosaic"
  | "vintage-phone"
  | "minimal-premium";

export interface StylePresetConfig {
  id: StylePreset;
  label: string;
  description: string;
  icon: string;
  systemPromptSuffix: string;
}

export interface GenerationRequest {
  prompt: string;
  style: StylePreset;
  format: "square" | "portrait" | "landscape" | "banner";
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  style: StylePreset;
  format: string;
  imageUrl: string;
  createdAt: string;
}
