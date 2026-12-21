import jsQR from 'jsqr';
export async function readQR(file) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = Object.assign(document.createElement('canvas'), { width: img.width * k, height: img.height * k });
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const found = jsQR(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
  if (!found) throw new Error('QR code illisible : reprends la photo de plus près.');
  return JSON.parse(found.data);
}
