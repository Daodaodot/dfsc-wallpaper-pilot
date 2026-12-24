import type { FileHandle } from 'node:fs/promises';
import type { Stats } from 'node:fs';

export function sameFile(a: Stats, b: Stats): boolean;
export function readPrefix(handle: FileHandle, size: number): Promise<Buffer>;
