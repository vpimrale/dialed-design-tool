import { NextRequest, NextResponse } from "next/server";
import { STYLE_PRESETS } from "@/lib/constants";
import { GenerationRequest } from "@/lib/types";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as GenerationRequest;
  const { prompt, style } = body;

  if (!prompt?.trim()) {
    return NextResponse.json(
      { error: "Prompt is required" },
      { status: 400 },
    );
  }

  const preset = STYLE_PRESETS.find((p) => p.id === style);
  if (!preset) {
    return NextResponse.json(
      { error: "Invalid style preset" },
      { status: 400 },
    );
  }

  const fullPrompt = `${prompt.trim()}, ${preset.systemPromptSuffix}`;

  // Try xAI Grok image generation if API key is set
  const xaiKey = process.env.XAI_API_KEY;
  if (xaiKey) {
    try {
      const res = await fetch("https://api.x.ai/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${xaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "grok-2-image",
          prompt: fullPrompt,
          n: 1,
          response_format: "b64_json",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const b64 = data.data?.[0]?.b64_json;
        if (b64) {
          return NextResponse.json({
            imageUrl: `data:image/png;base64,${b64}`,
          });
        }
      }
    } catch {
      // Fall through to placeholder
    }
  }

  // Try OpenAI DALL-E if API key is set
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const res = await fetch(
        "https://api.openai.com/v1/images/generations",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${openaiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "dall-e-3",
            prompt: fullPrompt,
            n: 1,
            size: "1024x1024",
            response_format: "b64_json",
          }),
        },
      );

      if (res.ok) {
        const data = await res.json();
        const b64 = data.data?.[0]?.b64_json;
        if (b64) {
          return NextResponse.json({
            imageUrl: `data:image/png;base64,${b64}`,
          });
        }
      }
    } catch {
      // Fall through to placeholder
    }
  }

  // Fallback: generate an SVG placeholder that looks styled
  const svg = generateStyledPlaceholder(prompt, preset.id);
  const b64Svg = Buffer.from(svg).toString("base64");

  return NextResponse.json({
    imageUrl: `data:image/svg+xml;base64,${b64Svg}`,
    placeholder: true,
  });
}

function generateStyledPlaceholder(prompt: string, style: string): string {
  const palettes: Record<string, { bg: string; fg: string; accent: string }> = {
    calligram: { bg: "#0a0a0a", fg: "#f5f5f0", accent: "#e8e0d0" },
    mosaic: { bg: "#1a1428", fg: "#f0e6ff", accent: "#c084fc" },
    "vintage-phone": { bg: "#1c1510", fg: "#f5e6c8", accent: "#d4a574" },
    "minimal-premium": { bg: "#0c0c0c", fg: "#ffffff", accent: "#888888" },
  };

  const p = palettes[style] ?? palettes["minimal-premium"];
  const words = prompt.split(" ").slice(0, 4).join(" ");
  const escapedWords = words
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" fill="${p.bg}"/>
  <defs>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feBlend in="SourceGraphic" mode="multiply" result="blend"/>
    </filter>
  </defs>
  <rect width="1024" height="1024" filter="url(#grain)" opacity="0.08"/>
  <circle cx="512" cy="400" r="180" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity="0.3"/>
  <circle cx="512" cy="400" r="120" fill="none" stroke="${p.accent}" stroke-width="1" opacity="0.2"/>
  <text x="512" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="52" font-weight="bold" fill="${p.fg}" letter-spacing="4">${escapedWords}</text>
  <text x="512" y="600" text-anchor="middle" font-family="monospace" font-size="14" fill="${p.accent}" opacity="0.6" letter-spacing="6">DIALED STUDIO</text>
  <line x1="412" y1="560" x2="612" y2="560" stroke="${p.accent}" stroke-width="0.5" opacity="0.3"/>
  <text x="512" y="640" text-anchor="middle" font-family="monospace" font-size="11" fill="${p.accent}" opacity="0.35" letter-spacing="3">${style.toUpperCase().replace("-", " ")}</text>
</svg>`;
}
