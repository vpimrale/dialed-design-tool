"use client";

import { useEffect, useState } from "react";
import { GenerateForm } from "@/components/generate-form";
import { Gallery } from "@/components/gallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { getGallery } from "@/lib/store";
import { GeneratedImage } from "@/lib/types";

export default function Home() {
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);
  const [activeTab, setActiveTab] = useState("create");

  useEffect(() => {
    setGallery(getGallery());
  }, []);

  function handleGenerated(image: GeneratedImage) {
    setGallery((prev) => [image, ...prev]);
    setActiveTab("gallery");
  }

  return (
    <main className="flex-1">
      {/* Header */}
      <header className="border-b border-border/50">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                <span className="gradient-text">Dialed Studio</span>
              </h1>
              <p className="mt-1 text-sm text-muted-foreground tracking-wide">
                MGMT Graphics Tool
              </p>
            </div>
            <p className="text-xs text-muted-foreground/50 font-mono">
              {gallery.length} design{gallery.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-card/50 border border-border/50">
            <TabsTrigger value="create" className="text-xs uppercase tracking-widest">
              Create
            </TabsTrigger>
            <TabsTrigger value="gallery" className="text-xs uppercase tracking-widest">
              Gallery
              {gallery.length > 0 && (
                <span className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 text-[10px] text-primary">
                  {gallery.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <Separator className="my-6 opacity-50" />

          <TabsContent value="create" className="mt-0">
            <div className="mx-auto max-w-lg">
              <GenerateForm onGenerated={handleGenerated} />
            </div>
          </TabsContent>

          <TabsContent value="gallery" className="mt-0">
            <Gallery images={gallery} onUpdate={setGallery} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/30 py-6">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-center text-[11px] text-muted-foreground/40 font-mono tracking-wider">
            DIALED STUDIO &middot; Non-generic design, always.
          </p>
        </div>
      </footer>
    </main>
  );
}
