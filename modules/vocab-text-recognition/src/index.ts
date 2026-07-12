import { requireNativeModule } from 'expo-modules-core';

export type RecognitionBlock = { text: string; x: number; y: number; width: number; height: number };
export default requireNativeModule<{ recognize(uri: string, languageHints: string[]): Promise<RecognitionBlock[]> }>('VocabTextRecognition');
