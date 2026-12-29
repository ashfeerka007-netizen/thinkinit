import fs from 'fs';
import zlib from 'zlib';

function createCRC32Table() {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
    }
    table[i] = c;
  }
  return table;
}

const crcTable = createCRC32Table();
function crc32(buf) {
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ -1) >>> 0;
}

function makeChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(12 + len);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4, 4, 'ascii');
  data.copy(buf, 8);
  const typeAndData = buf.slice(4, 8 + len);
  buf.writeUInt32BE(crc32(typeAndData), 8 + len);
  return buf;
}

function processLogo() {
  const buffer = fs.readFileSync('public/logo.png');
  let offset = 8;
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
  const stride = 1 + width * 4;
  const rawData = Buffer.alloc(width * height * 4);

  // Unfilter PNG
  let prevRow = Buffer.alloc(width * 4);
  for (let y = 0; y < height; y++) {
    const filter = decompressed[y * stride];
    const rowOffset = y * stride + 1;
    const currentRow = Buffer.alloc(width * 4);

    for (let x = 0; x < width * 4; x++) {
      const raw = decompressed[rowOffset + x];
      const a = x >= 4 ? currentRow[x - 4] : 0;
      const b = prevRow[x];
      const c = x >= 4 ? prevRow[x - 4] : 0;

      let val = raw;
      if (filter === 0) val = raw;
      else if (filter === 1) val = (raw + a) & 0xff;
      else if (filter === 2) val = (raw + b) & 0xff;
      else if (filter === 3) val = (raw + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        let pr;
        if (pa <= pb && pa <= pc) pr = a;
        else if (pb <= pc) pr = b;
        else pr = c;
        val = (raw + pr) & 0xff;
      }
      currentRow[x] = val;
    }

    currentRow.copy(rawData, y * width * 4);
    prevRow = currentRow;
  }

  let minX = width, maxX = 0, minY = height, maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      let r = rawData[idx];
      let g = rawData[idx + 1];
      let b = rawData[idx + 2];
      let a = rawData[idx + 3];

      const brightness = (r + g + b) / 3;

      // Ignore bottom horizontal line artifacts below y > 670 if needed
      if (y > 650 && brightness < 150) {
        rawData[idx + 3] = 0;
        continue;
      }

      if (brightness > 230 || a < 10) {
        rawData[idx + 3] = 0; // transparent
      } else {
        // Yellow idea rays
        if (r > 160 && g > 140 && b < 110) {
          rawData[idx] = 250;
          rawData[idx + 1] = 204;
          rawData[idx + 2] = 21; // Tailwind yellow-400
          rawData[idx + 3] = 255;
        } 
        // Purple ThinkinIT / purple circuit stem
        else if ((b > 130 && r > 90 && g < 160) || (b > 110 && r > 90 && g < 130)) {
          rawData[idx] = 142;
          rawData[idx + 1] = 115;
          rawData[idx + 2] = 255; // #8E73FF
          rawData[idx + 3] = 255;
        } 
        // Brain outlines and Tagline text "Innovate. Integrate. Elevate"
        else if (brightness < 210) {
          // Boost opacity and make bright crisp white
          rawData[idx] = 255;
          rawData[idx + 1] = 255;
          rawData[idx + 2] = 255;
          // Smooth alpha threshold
          const alphaVal = Math.min(255, Math.round(((230 - brightness) / 180) * 255));
          rawData[idx + 3] = Math.max(160, alphaVal);
        }

        if (rawData[idx + 3] > 40) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }

  console.log(`Bounding Box: X: [${minX}, ${maxX}], Y: [${minY}, ${maxY}]`);
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  console.log(`Cropped Dimensions: ${cropW} x ${cropH}`);

  const croppedData = Buffer.alloc(cropH * (1 + cropW * 4));
  for (let cy = 0; cy < cropH; cy++) {
    const srcY = minY + cy;
    croppedData[cy * (1 + cropW * 4)] = 0;
    for (let cx = 0; cx < cropW; cx++) {
      const srcX = minX + cx;
      const srcIdx = (srcY * width + srcX) * 4;
      const dstIdx = cy * (1 + cropW * 4) + 1 + cx * 4;
      croppedData[dstIdx] = rawData[srcIdx];
      croppedData[dstIdx + 1] = rawData[srcIdx + 1];
      croppedData[dstIdx + 2] = rawData[srcIdx + 2];
      croppedData[dstIdx + 3] = rawData[srcIdx + 3];
    }
  }

  const compressed = zlib.deflateSync(croppedData);

  const pngSig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(cropW, 0);
  ihdr.writeUInt32BE(cropH, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', compressed);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  const outPNG = Buffer.concat([pngSig, ihdrChunk, idatChunk, iendChunk]);
  fs.writeFileSync('public/logo-dark.png', outPNG);
  console.log('Wrote public/logo-dark.png successfully!');
}

processLogo();
