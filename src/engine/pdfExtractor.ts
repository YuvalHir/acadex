import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface PdfExtractionOutput {
  text: string;
  pageCount: number;
}

/**
 * Extracts readable text from a PDF file 100% client-side using pdfjs-dist.
 * Reconstructs line breaks using y-coordinate changes so downstream cleaning
 * can de-hyphenate wrapped academic words cleanly.
 */
export async function extractTextFromPdf(file: File): Promise<PdfExtractionOutput> {
  const buffer = await file.arrayBuffer();
  const loadingTask = getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    let lastY: number | null = null;
    const lines: string[] = [];
    let currentLine = '';

    for (const item of content.items) {
      if (!('str' in item)) continue;
      const y = Array.isArray(item.transform) ? item.transform[5] : null;
      const text = item.str;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = text;
      } else {
        currentLine += (currentLine && text && !currentLine.endsWith(' ') ? ' ' : '') + text;
      }
      if (y !== null) lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    pageTexts.push(lines.join('\n'));
  }

  return {
    text: pageTexts.join('\n\n'),
    pageCount: pdf.numPages,
  };
}
