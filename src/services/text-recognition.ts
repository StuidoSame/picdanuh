import type { AppSettings, LanguageCode, RecognitionBlock, VocabWord } from '@/types/models';
import recognizer from 'vocab-text-recognition';
import { id } from '@/utils/language';

const hints = (source: LanguageCode, target: LanguageCode) => Array.from(new Set([source, target]));
const onlyNumberOrSymbol = (text: string) => /^[\d\s\p{P}\p{S}]+$/u.test(text);

export function pairRecognitionBlocks(blocks: RecognitionBlock[], settings: AppSettings): VocabWord[] {
  const sorted = [...blocks].filter((block) => !settings.excludeNumbersAndSymbols || !onlyNumberOrSymbol(block.text)).sort((a, b) => Math.abs(a.y - b.y) < Math.max(a.height, b.height) * 0.55 ? a.x - b.x : a.y - b.y);
  const pairs: Array<{ left: RecognitionBlock; right?: RecognitionBlock }> = [];
  for (let index = 0; index < sorted.length; index += 1) {
    const left = sorted[index]; const candidate = sorted[index + 1];
    const sameLine = candidate && Math.abs(left.y - candidate.y) < Math.max(left.height, candidate.height) * 0.65;
    pairs.push({ left, right: sameLine ? candidate : undefined }); if (sameLine) index += 1;
  }
  const now = new Date().toISOString(); const seen = new Set<string>();
  return pairs.flatMap((pair, order) => { const word = pair.left.text.trim(); const meaning = pair.right?.text.trim() ?? ''; const key = `${word}\u0000${meaning}`; if (settings.autoRemoveDuplicates && seen.has(key)) return []; seen.add(key); return [{ id: id(), order, word, meaning, isUncertain: !pair.right, wrongCount: 0, createdAt: now, updatedAt: now }]; });
}
export async function recognizeImage(uri: string, source: LanguageCode, target: LanguageCode, settings: AppSettings) { return pairRecognitionBlocks(await recognizer.recognize(uri, hints(source, target)), settings); }
