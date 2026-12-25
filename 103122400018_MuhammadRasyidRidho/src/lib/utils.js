// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
