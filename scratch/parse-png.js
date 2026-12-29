import fs from 'fs';
import zlib from 'zlib';

function parsePNG(buffer) {
  let offset = 8; // PNG signature
  let width, height, bitDepth, colorType;
  let idatBuffers = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const data = buffer.slice(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idatBuffers.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  const decompressed = zlib.inflateSync(Buffer.concat(idatBuffers));
  return { width, height, bitDepth, colorType, decompressed };
}

try {
  const fileBuf = fs.readFileSync('public/logo.png');
  const { width, height, bitDepth, colorType, decompressed } = parsePNG(fileBuf);
  console.log(`PNG Parsed: ${width}x${height}, bitDepth: ${bitDepth}, colorType: ${colorType}, decompressed len: ${decompressed.length}`);
} catch (e) {
  console.error(e);
}
