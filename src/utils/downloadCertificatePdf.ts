import { jsPDF } from 'jspdf';
import { Certificate } from '../data/certificates';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load certificate image'));
    img.src = src;
  });
}

export async function downloadCertificateAsPdf(certificate: Certificate): Promise<void> {
  const img = await loadImage(certificate.image);
  const width = img.naturalWidth || 1200;
  const height = img.naturalHeight || 900;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const orientation = width >= height ? 'landscape' : 'portrait';

  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [width, height],
    hotfixes: ['px_scaling'],
  });

  pdf.setProperties({
    title: certificate.title,
    subject: `${certificate.issuer} Certificate`,
    author: 'Pranav Pathania',
  });

  pdf.addImage(imgData, 'JPEG', 0, 0, width, height);

  const safeSlug = certificate.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  pdf.save(`${safeSlug || certificate.id}.pdf`);
}
