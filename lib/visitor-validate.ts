import { wordCount } from "./ordinal";

export const NAME_WORD_LIMIT = 5;
export const MESSAGE_WORD_LIMIT = 20;
export const MAX_SKETCH_BYTES = 1_000_000;
export const CANVAS_SIZE = 512;
export const DEFAULT_CANVAS = "#b8b8b8";

export const INKS = [
  { id: "black", value: "#000000", label: "Black" },
  { id: "white", value: "#ffffff", label: "White" },
  { id: "red", value: "#ef4444", label: "Red" },
  { id: "blue", value: "#3b82f6", label: "Blue" },
  { id: "green", value: "#22c55e", label: "Green" },
  { id: "yellow", value: "#eab308", label: "Yellow" },
  { id: "orange", value: "#fb923c", label: "Orange" },
  { id: "purple", value: "#a855f7", label: "Purple" },
  { id: "teal", value: "#1db4b9", label: "Teal" },
] as const;

export type SketchMark = {
  id: string;
  name: string;
  message: string;
  imageUrl: string;
  createdAt: string;
};

export function validateMarkFields(name: string, message: string): string | null {
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();
  if (!trimmedName || !trimmedMessage) return "Please enter both name and message.";
  if (wordCount(trimmedName) > NAME_WORD_LIMIT) return "Name must be 5 words or less.";
  if (wordCount(trimmedMessage) > MESSAGE_WORD_LIMIT) return "Message must be 20 words or less.";
  if (trimmedName.length > 80) return "Name must be 5 words or less.";
  if (trimmedMessage.length > 280) return "Message must be 20 words or less.";
  return null;
}

export function isPng(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  );
}
