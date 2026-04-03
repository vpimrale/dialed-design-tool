"use client";

import { useState } from "react";
import Image from "next/image";
import { GeneratedImage } from "@/lib/types";
import { STYLE_PRESETS } from "@/lib/constants";
import { removeFromGallery } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: GeneratedImage[];
  onUpdate: (images: GeneratedImage[]) => void;
}

export function Gallery({ images, onUpdate }: GalleryProps) {
  const [selected, setSelected] = useState<GeneratedImage | null>(null);

  function handleDownload(image: GeneratedImage) {
    const a = document.createElement("a");
    a.href = image.imageUrl;
    const ext = image.imageUrl.startsWith("data:image/svg") ? "svg" : "png";
    a.download = `dialed-studio-${image.id.slice(0, 8)}.${ext}`;
    a.click();
  }

  function handleDelete(id: string) {
    const updated = removeFromGallery(id);
    onUpdate(updated);
    if (selected?.id === id) setSelected(null);
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-4xl mb-4 opacity-30">◎</div>
        <p className="text-muted-foreground text-sm">
          No designs yet. Create your first one.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image) => {
          const preset = STYLE_PRESETS.find((p) => p.id === image.style);
          return (
            <button
              key={image.id}
              onClick={() => setSelected(image)}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-lg border border-border/50",
                "bg-card/30 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
              )}
            >
              <Image
                src={image.imageUrl}
                alt={image.prompt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-xs text-white/90 line-clamp-2 text-left">
                  {image.prompt}
                </p>
                {preset && (
                  <Badge
                    variant="secondary"
                    className="mt-1.5 text-[10px] bg-white/10 text-white/70 border-0"
                  >
                    {preset.icon} {preset.label}
                  </Badge>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-card border-border">
          <DialogTitle className="sr-only">
            {selected?.prompt ?? "Generated design"}
          </DialogTitle>
          {selected && (
            <div className="flex flex-col">
              <div className="relative aspect-square w-full bg-black">
                <Image
                  src={selected.imageUrl}
                  alt={selected.prompt}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div className="p-5 space-y-3">
                <p className="text-sm text-foreground/90">{selected.prompt}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline" className="text-[10px]">
                    {STYLE_PRESETS.find((p) => p.id === selected.style)?.label}
                  </Badge>
                  <span>&middot;</span>
                  <span>
                    {new Date(selected.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    onClick={() => handleDownload(selected)}
                    className="text-xs"
                  >
                    Download
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(selected.id)}
                    className="text-xs text-destructive hover:text-destructive"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
