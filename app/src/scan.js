import jsQR from 'jsqr';
export async function scanCamera(video, stop) {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
  video.srcObject = stream; await video.play();
  const c = document.createElement('canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
  try {
    while (!stop.aborted) {
      if (video.videoWidth) {
        c.width = video.videoWidth; c.height = video.videoHeight; ctx.drawImage(video, 0, 0);
        const f = jsQR(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
        if (f) { try { return JSON.parse(f.data); } catch {} }
      }
      await new Promise(r => setTimeout(r, 200));
    }
    throw new Error('Scan annulé');
  } finally { stream.getTracks().forEach(t => t.stop()); video.srcObject = null; }
}
