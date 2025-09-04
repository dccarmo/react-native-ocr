import NitroModules;
import Vision;



class HybridOCR : HybridOCRSpec {
  func requestTextRecognition(cgImage: CGImage) async throws -> [String] {
    return try await withCheckedThrowingContinuation { continuation in
      let requestHandler = VNImageRequestHandler(cgImage: cgImage)
      let request = VNRecognizeTextRequest() { (request, error) in
        guard let observations =
                request.results as? [VNRecognizedTextObservation] else {
          continuation.resume(throwing: error!)
          return
        }
        
        let recognizedStrings = observations.compactMap { observation in
            return observation.topCandidates(1).first?.string
        }
        
        continuation.resume(returning: recognizedStrings)
      }
      
      do {
          try requestHandler.perform([request])
      } catch {
          continuation.resume(throwing: error)
      }
    }
  }
  
  public func recognizeText(imagePath: String) throws -> Promise<String> {
    guard let imageURL = URL(string: imagePath) else {
      throw RuntimeError.error(withMessage: "Invalid image path: \(imagePath)")
    }
    
    guard let cgImage = UIImage(contentsOfFile: imageURL.path)?.cgImage else {
        throw RuntimeError.error(withMessage: "Invalid image: \(imageURL)")
    }
  
    
    return Promise.async {
      let texts = try await self.requestTextRecognition(cgImage: cgImage)
      
      return texts.joined(separator: " ")
    }
  }
}
