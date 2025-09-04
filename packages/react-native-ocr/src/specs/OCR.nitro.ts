import { type HybridObject } from 'react-native-nitro-modules'

export interface OCR extends HybridObject<{ ios: 'swift'; android: 'kotlin' }> {
  recognizeText(imagePath: string): Promise<string>
}
