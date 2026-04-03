"use client";

import { STYLE_PRESETS } from "@/lib/constants";
import { StylePreset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StylePresetPickerProps {
  value: StylePreset;
  onChange: (value: StylePreset) => void;
}

export function StylePresetPicker({ value, onChange }: StylePresetPickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {STYLE_PRESETS.map((preset) => (
        <button
          key={preset.id}
          type="button"
          onClick={() => onChange(preset.id)}
          className={cn(
            "group relative flex flex-col items-start gap-2 rounded-lg border p-4 text-left transition-all duration-200",
            "hover:border-primary/50 hover:bg-accent/50",
            value === preset.id
              ? "border-primary bg-accent/70 shadow-[0_0_20px_-6px] shadow-primary/20"
              : "border-border bg-card/50",
          )}
        >
          <div className="flex w-full items-center justify-between">
            <span className="text-2xl leading-none">{preset.icon}</span>
            <div
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                value === preset.id ? "bg-primary" : "bg-muted",
              )}
            />
          </div>
          <div>
            <p className="font-medium text-sm">{preset.label}</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
              {preset.description}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
