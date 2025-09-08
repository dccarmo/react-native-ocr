import { NitroModules } from 'react-native-nitro-modules'
import type { OCR as OCRType } from './specs/OCR.nitro'

export const OCR = NitroModules.createHybridObject<OCRType>('OCR')

export type { OCRType }
