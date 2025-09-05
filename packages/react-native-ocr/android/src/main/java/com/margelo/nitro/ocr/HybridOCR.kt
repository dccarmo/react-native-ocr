package com.margelo.nitro.ocr

import android.graphics.BitmapFactory
import com.margelo.nitro.core.Promise
import com.margelo.nitro.ocr.HybridOCRSpec
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.common.InputImage
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.net.URL
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException
import kotlin.coroutines.suspendCoroutine

class HybridOCR: HybridOCRSpec() {
    private suspend fun getInputImage(
        imagePath: String
    ): InputImage {
        try {
            val bitmap = BitmapFactory.decodeStream(withContext(Dispatchers.IO) {
                URL(imagePath).openStream()
            })

            return InputImage.fromBitmap(bitmap, 0)
        } catch (e: Exception) {
            throw Error("Could not load image from $imagePath", e)
        }
    }

    private suspend fun processTextRecognition(inputImage: InputImage): String = suspendCoroutine { continuation ->
        val recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)

        recognizer.process(inputImage)
            .addOnSuccessListener { visionText ->
                continuation.resume(visionText.text)
            }
            .addOnFailureListener { e ->
                continuation.resumeWithException(e)
            }
    }

    override fun recognizeText(imagePath: String): Promise<String> {
        return Promise.async {
            val inputImage = getInputImage(imagePath)

            processTextRecognition(inputImage)
        }
    }
}