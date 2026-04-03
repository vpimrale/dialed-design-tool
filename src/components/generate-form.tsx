"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StylePresetPicker } from "./style-preset-picker";
import { FORMAT_OPTIONS } from "@/lib/constants";
import { GeneratedImage, StylePreset } from "@/lib/types";
import { addToGallery } from "@/lib/store";

interface GenerateFormProps {
  onGenerated: (image: GeneratedImage) => void;
}

export function GenerateForm({ onGenerated }: GenerateFormProps) {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<StylePreset>("vintage-phone");
  const [format, setFormat] = useState<"square" | "portrait" | "landscape" | "banner">("square");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!prompt.trim() || loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style, format }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const image: GeneratedImage = {
        id: crypto.randomUUID(),
        prompt,
        style,
        format,
        imageUrl: data.imageUrl,
        createdAt: new Date().toISOString(),
      };

      const updated = addToGallery(image);
      onGenerated(image);
      void updated;
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Describe your design
        </label>
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder='e.g. "Dialed MGMT logo in old phone style" or "Abstract mosaic letter D for brand identity"'
          className="min-h-[100px] resize-none bg-card/50 text-sm placeholder:text-muted-foreground/50"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.metaKey) handleGenerate();
          }}
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Style preset
        </label>
        <StylePresetPicker value={style} onChange={setStyle} />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Format
        </label>
        <Select value={format} onValueChange={(v) => setFormat(v as typeof format)}>
          <SelectTrigger className="bg-card/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FORMAT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        onClick={handleGenerate}
        disabled={!prompt.trim() || loading}
        className="w-full h-12 text-sm font-semibold uppercase tracking-widest"
        size="lg"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Generating...
          </span>
        ) : (
          "Generate Design"
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground/60">
        Cmd+Enter to generate &middot; Connects to xAI Grok or DALL-E when API key is set
      </p>
    </div>
  );
}
