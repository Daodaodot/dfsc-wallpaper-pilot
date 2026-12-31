export function firstGifFrame(bytes) {
  const invalid = () => { throw new Error('Invalid GIF preview'); };
  if (bytes.length < 14 || !['GIF87a', 'GIF89a'].includes(bytes.toString('ascii', 0, 6))) return invalid();
  const width = bytes.readUInt16LE(6), height = bytes.readUInt16LE(8);
  if (!width || !height || width > 2048 || height > 2048 || width * height > 2_097_152) return invalid();
  const palette = packed => packed & 0x80 ? 3 * (2 << (packed & 7)) : 0;
  const headerEnd = 13 + palette(bytes[10]);
  function blocks(offset) {
    while (offset < bytes.length) {
      const size = bytes[offset++];
      if (!size) return offset;
      offset += size;
    }
    return invalid();
  }
  let index = headerEnd, control;
  while (index < bytes.length) {
    if (bytes[index] === 0x21) {
      if (bytes[index + 1] === 0xf9) {
        if (bytes[index + 2] !== 4 || bytes[index + 7] !== 0) return invalid();
        control = bytes.subarray(index, index + 8);
      }
      index = blocks(index + 2);
      continue;
    }
    if (bytes[index] !== 0x2c || index + 10 >= bytes.length) return invalid();
    const left = bytes.readUInt16LE(index + 1), top = bytes.readUInt16LE(index + 3);
    const frameWidth = bytes.readUInt16LE(index + 5), frameHeight = bytes.readUInt16LE(index + 7);
    if (!frameWidth || !frameHeight || left + frameWidth > width || top + frameHeight > height) return invalid();
    const start = index + 10 + palette(bytes[index + 9]);
    if (bytes[start] < 2 || bytes[start] > 8 || start >= bytes.length) return invalid();
    const end = blocks(start + 1);
    if (end - index > 2 * 1024 * 1024) return invalid();
    return Buffer.concat([bytes.subarray(0, headerEnd), ...(control ? [control] : []),
      bytes.subarray(index, end), Buffer.from([0x3b])]);
  }
  return invalid();
}
