import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import type { DesignOptionId, DesignOptionMeta } from '../data/designOptions';

export interface CaptureResult {
  dataUrl: string;
  width: number;
  height: number;
  pixelRatio: number;
}

export interface ExportProgress {
  label: string;
  percent: number;
}

const CAPTURE_WIDTH = 1440;
const CAPTURE_TIMEOUT_MS = 45000;

function waitFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let left = count;
    const step = () => {
      left -= 1;
      if (left <= 0) resolve();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

async function waitForAssetsInDocument(doc: Document): Promise<void> {
  try {
    if (doc.fonts && doc.fonts.ready) {
      await Promise.race([
        doc.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 4000)),
      ]);
    }
  } catch {
    // Font loading checks may fail in strict contexts; continue safely.
  }

  const imgs = Array.from(doc.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 4500);
      });
    })
  );
}

function computeSafePixelRatio(width: number, height: number): number {
  const maxDim = 14000;
  const maxArea = 16_000_000;
  const ratioByDim = maxDim / Math.max(width, height, 1);
  const ratioByArea = Math.sqrt(maxArea / Math.max(width * height, 1));
  const clamped = Math.min(2, ratioByDim, ratioByArea);
  return Math.max(0.5, Number(clamped.toFixed(2)));
}

/**
 * Runs inside the isolated 1440px capture iframe (?view=<option>&capture=1)
 * so Tailwind v4 styles, media queries, fonts, and images evaluate natively at desktop width.
 */
export async function captureCurrentDocument(): Promise<CaptureResult> {
  await waitForAssetsInDocument(document);
  await waitFrames(3);

  const root = document.getElementById('root') || document.body;
  const width = CAPTURE_WIDTH;
  const height = Math.max(
    900,
    Math.ceil(
      Math.max(
        root.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )
    )
  );
  const pixelRatio = computeSafePixelRatio(width, height);

  const baseOptions = {
    width,
    height,
    canvasWidth: Math.round(width * pixelRatio),
    canvasHeight: Math.round(height * pixelRatio),
    pixelRatio: 1,
    quality: 0.9,
    backgroundColor: '#ffffff',
    cacheBust: false,
    style: {
      width: `${width}px`,
      height: `${height}px`,
      margin: '0',
      padding: '0',
      transform: 'none',
    },
    filter: (node: HTMLElement) => {
      if (node && node.getAttribute && node.getAttribute('data-floating-chrome') === 'true') {
        return false;
      }
      return true;
    },
  };

  let dataUrl: string;
  try {
    dataUrl = await toJpeg(root, baseOptions);
  } catch {
    // Fallback cleanly when remote font CSS triggers CORS tainting.
    dataUrl = await toJpeg(root, {
      ...baseOptions,
      skipFonts: true,
    });
  }

  return { dataUrl, width, height, pixelRatio };
}

/**
 * Spawns an off-screen same-origin 1440px iframe for a given option, waits for
 * the iframe to finish rendering & rasterizing via html-to-image, and cleans up.
 */
export function captureOptionInFrame(optionId: DesignOptionId): Promise<CaptureResult> {
  return new Promise((resolve, reject) => {
    const requestId = `cap-${optionId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('tabindex', '-1');
    iframe.src = `/?view=${encodeURIComponent(optionId)}&capture=1`;
    iframe.style.position = 'fixed';
    iframe.style.left = '-2400px';
    iframe.style.top = '0px';
    iframe.style.width = `${CAPTURE_WIDTH}px`;
    iframe.style.height = '900px';
    iframe.style.border = '0';
    iframe.style.opacity = '0.01';
    iframe.style.pointerEvents = 'none';
    iframe.style.zIndex = '-1';

    let settled = false;
    let startedCapture = false;

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timeoutId);
      iframe.remove();
    };

    const fail = (err: Error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    };

    const timeoutId = window.setTimeout(() => {
      fail(new Error('Capture timed out. Please try again.'));
    }, CAPTURE_TIMEOUT_MS);

    const triggerCapture = () => {
      if (startedCapture || settled || !iframe.contentWindow) return;
      startedCapture = true;
      iframe.contentWindow.postMessage(
        { type: 'PAYGCC_RUN_CAPTURE', optionId, requestId },
        window.location.origin
      );
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'PAYGCC_CAPTURE_READY' && data.optionId === optionId) {
        triggerCapture();
        return;
      }

      if (data.type === 'PAYGCC_CAPTURE_RESULT' && data.requestId === requestId) {
        if (settled) return;
        settled = true;
        cleanup();
        if (data.error) {
          reject(new Error(String(data.error)));
        } else {
          resolve(data.result as CaptureResult);
        }
      }
    };

    window.addEventListener('message', onMessage);
    document.body.appendChild(iframe);
  });
}

function triggerDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function addFullProofPage(
  pdf: jsPDF,
  result: CaptureResult,
  isFirstPage: boolean
): void {
  const pdfWidth = 720;
  const pdfHeight = Math.max(400, Math.round(pdfWidth * (result.height / result.width)));
  const orientation = pdfHeight >= pdfWidth ? 'portrait' : 'landscape';

  if (isFirstPage) {
    // Re-initialized caller handles first page dimensions directly.
    pdf.addImage(result.dataUrl, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    return;
  }

  pdf.addPage([pdfWidth, pdfHeight], orientation);
  pdf.addImage(result.dataUrl, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
}

function drawCoverIndexPage(pdf: jsPDF, options: DesignOptionMeta[]): void {
  const w = 960;
  const h = 540;

  // Soft warm neutral presentation canvas
  pdf.setFillColor(246, 244, 239);
  pdf.rect(0, 0, w, h, 'F');

  // Subtle folded PAYGCC brand mark (vector geometric emblem)
  pdf.setFillColor(84, 239, 183);
  pdf.roundedRect(68, 58, 28, 30, 6, 6, 'F');
  pdf.setFillColor(246, 244, 239);
  pdf.roundedRect(77, 67, 11, 10, 2, 2, 'F');
  pdf.setFillColor(29, 179, 133);
  pdf.rect(68, 77, 9, 11, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(26, 26, 26);
  pdf.text('PAYGCC', 106, 78);

  // Main title
  pdf.setFont('times', 'normal');
  pdf.setFontSize(46);
  pdf.setTextColor(24, 24, 24);
  pdf.text('Homepage Options', 68, 176);

  // Quiet hairline divider
  pdf.setDrawColor(214, 209, 200);
  pdf.setLineWidth(1);
  pdf.line(68, 206, w - 68, 206);

  // Indexed option directory rows
  let rowY = 266;
  const rowStep = 58;

  options.forEach((opt, idx) => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    pdf.setTextColor(138, 133, 124);
    pdf.text(opt.number, 68, rowY);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(15);
    pdf.setTextColor(26, 26, 26);
    pdf.text(opt.label, 108, rowY);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(15);
    pdf.setTextColor(92, 88, 82);
    pdf.text(`—  ${opt.title}`, 182, rowY);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    pdf.setTextColor(138, 133, 124);
    pdf.text(`Page ${idx + 2}`, w - 68, rowY, { align: 'right' });

    if (idx < options.length - 1) {
      pdf.setDrawColor(229, 224, 215);
      pdf.setLineWidth(0.75);
      pdf.line(68, rowY + 20, w - 68, rowY + 20);
    }

    rowY += rowStep;
  });

  // Minimal footer line
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.5);
  pdf.setTextColor(145, 140, 131);
  pdf.text('PAYGCC · Client Presentation', 68, h - 42);
  pdf.text(`${options.length} Options`, w - 68, h - 42, { align: 'right' });
}

export async function exportOptionJpg(
  option: DesignOptionMeta,
  onProgress?: (progress: ExportProgress) => void
): Promise<void> {
  onProgress?.({ label: `Rendering ${option.label}…`, percent: 35 });
  const result = await captureOptionInFrame(option.id);
  onProgress?.({ label: `Downloading ${option.label} JPG…`, percent: 90 });
  triggerDownload(result.dataUrl, `${option.exportName}.jpg`);
  onProgress?.({ label: `Downloaded ${option.label} JPG`, percent: 100 });
}

export async function exportOptionPdf(
  option: DesignOptionMeta,
  onProgress?: (progress: ExportProgress) => void
): Promise<void> {
  onProgress?.({ label: `Rendering ${option.label}…`, percent: 35 });
  const result = await captureOptionInFrame(option.id);
  onProgress?.({ label: `Building ${option.label} PDF…`, percent: 82 });

  const pdfWidth = 720;
  const pdfHeight = Math.max(400, Math.round(pdfWidth * (result.height / result.width)));
  const pdf = new jsPDF({
    orientation: pdfHeight >= pdfWidth ? 'portrait' : 'landscape',
    unit: 'pt',
    format: [pdfWidth, pdfHeight],
    compress: true,
  });

  addFullProofPage(pdf, result, true);
  pdf.save(`${option.exportName}.pdf`);
  onProgress?.({ label: `Downloaded ${option.label} PDF`, percent: 100 });
}

export async function exportAllJpgs(
  options: DesignOptionMeta[],
  onProgress?: (progress: ExportProgress) => void
): Promise<void> {
  for (let i = 0; i < options.length; i += 1) {
    const opt = options[i];
    const basePct = Math.round((i / options.length) * 100);
    onProgress?.({
      label: `Exporting ${opt.label} JPG (${i + 1}/${options.length})…`,
      percent: Math.max(10, basePct + 12),
    });
    const result = await captureOptionInFrame(opt.id);
    triggerDownload(result.dataUrl, `${opt.exportName}.jpg`);
    if (i < options.length - 1) {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }
  onProgress?.({ label: 'All JPGs downloaded', percent: 100 });
}

export async function exportAllPdfDeck(
  options: DesignOptionMeta[],
  onProgress?: (progress: ExportProgress) => void
): Promise<void> {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [960, 540],
    compress: true,
  });

  drawCoverIndexPage(pdf, options);

  for (let i = 0; i < options.length; i += 1) {
    const opt = options[i];
    const pct = Math.round(((i + 0.3) / options.length) * 90);
    onProgress?.({
      label: `Adding ${opt.label} to PDF deck (${i + 1}/${options.length})…`,
      percent: Math.max(12, pct),
    });
    const result = await captureOptionInFrame(opt.id);
    addFullProofPage(pdf, result, false);
  }

  onProgress?.({ label: 'Saving combined PDF deck…', percent: 96 });
  pdf.save('PAYGCC-Homepage-Options.pdf');
  onProgress?.({ label: 'Combined PDF downloaded', percent: 100 });
}
