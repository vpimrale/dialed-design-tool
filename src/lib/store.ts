"use client";

import { GeneratedImage } from "./types";

const STORAGE_KEY = "dialed-studio-gallery";

export function getGallery(): GeneratedImage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GeneratedImage[]) : [];
  } catch {
    return [];
  }
}

export function addToGallery(image: GeneratedImage): GeneratedImage[] {
  const gallery = getGallery();
  const updated = [image, ...gallery];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function removeFromGallery(id: string): GeneratedImage[] {
  const gallery = getGallery().filter((img) => img.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gallery));
  return gallery;
}
