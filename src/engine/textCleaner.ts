const ABBREV_MARK = '\uE000';

const ACADEMIC_ABBREVIATIONS = [
  'e.g.',
  'i.e.',
  'et al.',
  'etc.',
  'vs.',
  'Fig.',
  'Figs.',
  'Eq.',
  'Eqs.',
  'Ref.',
  'Refs.',
  'Sec.',
  'Vol.',
  'No.',
  'Dr.',
  'Prof.',
  'Mr.',
  'Ms.',
  'approx.',
  'ca.',
  'cf.',
  'resp.',
];

/**
 * Cleans pasted academic/PDF text by stripping LaTeX equations, citation brackets,
 * and broken PDF line-wraps, then splits it into readable candidate sentences.
 */
export function cleanAcademicText(rawText: string): string {
  let text = rawText
    .replace(/\r\n/g, '\n')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, ' - ')
    .replace(/\u00A0/g, ' ');

  // Strip LaTeX environments and math blocks
  text = text
    .replace(/\\begin\{[^}]+\}[\s\S]*?\\end\{[^}]+\}/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\\\([\s\S]*?\\\)/g, ' ')
    .replace(/\$[^$\n]{1,120}\$/g, ' [formula] ');

  // Strip numeric and author-year citation brackets like [1], [1, 2], [3-7], (Smith et al., 2020)
  text = text
    .replace(/\[\s*\d+(?:\s*[-–,]\s*\d+)*\s*\]/g, '')
    .replace(/\(\s*[A-Z][A-Za-z-]+(?:\s+et\s+al\.?)?,?\s*\d{4}[a-z]?(?:\s*;\s*[^)]+)?\s*\)/g, '');

  // Fix hyphenated line breaks from PDF copy-paste: "aerody-\nnamic" -> "aerodynamic"
  text = text.replace(/([a-zA-Z])-\s*\n\s*([a-zA-Z])/g, '$1$2');

  // Preserve paragraph breaks while joining soft-wrapped lines inside paragraphs
  text = text
    .replace(/\n{2,}/g, '\n\n')
    .replace(/(?<!\n)\n(?!\n)/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return text;
}

export function splitIntoSentences(rawText: string): string[] {
  const cleaned = cleanAcademicText(rawText);
  if (!cleaned) return [];

  let protectedText = cleaned;
  for (const abbr of ACADEMIC_ABBREVIATIONS) {
    const escaped = abbr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'g');
    protectedText = protectedText.replace(regex, abbr.replace(/\./g, ABBREV_MARK));
  }

  // Protect decimal numbers like 3.14 or 0.05
  protectedText = protectedText.replace(/(\d)\.(\d)/g, `$1${ABBREV_MARK}$2`);

  const rawSentences = protectedText
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"(\[])|\n{2,}/)
    .map((s) => s.replace(new RegExp(ABBREV_MARK, 'g'), '.').replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  return rawSentences.filter((sentence) => {
    const words = sentence.split(/\s+/);
    if (words.length < 5 || words.length > 50) return false;
    // Reject lines that are mostly symbols, equations, or uppercase headings
    const alphaChars = (sentence.match(/[a-zA-Z]/g) || []).length;
    if (alphaChars / sentence.length < 0.62) return false;
    // Reject sentences that look like references/metadata
    if (/^(doi:|https?:|arXiv:|copyright|keywords:|abstract:?$)/i.test(sentence)) return false;
    return true;
  });
}
