type Base = { id: string; label: string };
export type WallpaperProperty = Base & (
  | { type: 'bool'; defaultValue: boolean }
  | { type: 'slider'; defaultValue: number; min: number; max: number; step: number }
  | { type: 'combo'; defaultValue: string | number; options: { value: string | number; label: string }[] }
);
export function normalizeWallpaperProperties(properties: unknown): WallpaperProperty[];
export function buildWallpaperPropertyPatch(fields: readonly WallpaperProperty[], changes: unknown):
  Record<string, { value: string | number | boolean }> | null;
