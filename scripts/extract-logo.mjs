import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import sharp from 'sharp';

/**
 * Extracts the exact supplied "Frame Workz" script wordmark from
 * public/images/frameworkz-logo-source.pdf (JPEG color stream + FlateDecode SMask)
 * into lossless transparent PNG and WebP files without altering its artwork.
 */
async function extractLogo() {
  const pdfPath = 'public/images/frameworkz-logo-source.pdf';
  if (!fs.existsSync(pdfPath)) {
    throw new Error(`Supplied logo PDF not found at ${pdfPath}`);
  }

  const pdfBuffer = fs.readFileSync(pdfPath);
  const pdfLatin = pdfBuffer.toString('latin1');

  // Locate the 2075x758 SMask (FlateDecode grayscale alpha channel) and DCTDecode image
  const objRegex = /(\d+)\s+0\s+obj\s*<<([\s\S]*?)>>\s*stream\r?\n/g;
  let alphaBuffer = null;
  let jpegBuffer = null;
  let width = 2075;
  let height = 758;

  let match;
  while ((match = objRegex.exec(pdfLatin)) !== null) {
    const dict = match[2];
    const streamStart = match.index + match[0].length;
    const endIdx = pdfLatin.indexOf('\nendstream', streamStart);
    const endIdxAlt = pdfLatin.indexOf('endstream', streamStart);
    const streamEnd = endIdx !== -1 ? endIdx : endIdxAlt;
    const rawStream = pdfBuffer.subarray(streamStart, streamEnd);

    if (dict.includes('/Subtype /Image') && dict.includes('/FlateDecode')) {
      const wMatch = dict.match(/\/Width\s+(\d+)/);
      const hMatch = dict.match(/\/Height\s+(\d+)/);
      if (wMatch) width = Number(wMatch[1]);
      if (hMatch) height = Number(hMatch[1]);
      alphaBuffer = zlib.inflateSync(rawStream);
    } else if (dict.includes('/Subtype /Image') && dict.includes('/DCTDecode')) {
      jpegBuffer = rawStream;
    }
  }

  if (!jpegBuffer || !alphaBuffer) {
    throw new Error('Could not locate both DCTDecode image and FlateDecode alpha SMask in logo PDF.');
  }

  // Decode JPEG to raw RGB
  const { data: rgbData, info } = await sharp(jpegBuffer)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (info.width !== width || info.height !== height) {
    throw new Error(`Dimension mismatch: RGB ${info.width}x${info.height} vs SMask ${width}x${height}`);
  }

  // Build RGBA buffer using the exact SMask alpha channel
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const a = alphaBuffer[i];
    // Preserve black ink cleanly, eliminate white matte fringe where alpha > 0
    rgba[i * 4] = rgbData[i * 3];
    rgba[i * 4 + 1] = rgbData[i * 3 + 1];
    rgba[i * 4 + 2] = rgbData[i * 3 + 2];
    rgba[i * 4 + 3] = a;
  }

  const outDir = path.resolve('public/images');
  fs.mkdirSync(outDir, { recursive: true });

  // Trim outer transparent padding slightly while keeping clean breathing margin
  const baseImage = sharp(rgba, {
    raw: { width, height, channels: 4 },
  }).trim();

  await baseImage
    .clone()
    .resize({ width: 820, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, 'frameworkz-logo.png'));

  await baseImage
    .clone()
    .resize({ width: 820, withoutEnlargement: true })
    .webp({ quality: 92, lossless: true })
    .toFile(path.join(outDir, 'frameworkz-logo.webp'));

  // Create an inverted white version strictly for dark footer/contrast surfaces (preserving exact shape)
  const { data: trimmedData, info: trimmedInfo } = await baseImage
    .clone()
    .resize({ width: 820, withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const whiteRgba = Buffer.from(trimmedData);
  for (let i = 0; i < trimmedInfo.width * trimmedInfo.height; i++) {
    whiteRgba[i * 4] = 250;
    whiteRgba[i * 4 + 1] = 246;
    whiteRgba[i * 4 + 2] = 238;
  }

  await sharp(whiteRgba, {
    raw: { width: trimmedInfo.width, height: trimmedInfo.height, channels: 4 },
  })
    .webp({ quality: 92, lossless: true })
    .toFile(path.join(outDir, 'frameworkz-logo-light.webp'));

  console.log(`Extracted logo artwork (${trimmedInfo.width}x${trimmedInfo.height}) to public/images/`);
}

extractLogo().catch((err) => {
  console.error(err);
  process.exit(1);
});
