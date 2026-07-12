import ExpoModulesCore
import UIKit
import Vision

public final class VocabTextRecognitionModule: Module {
  public func definition() -> ModuleDefinition {
    Name("VocabTextRecognition")

    AsyncFunction("recognize") { (uri: String, languageHints: [String]) async throws -> [[String: Any]] in
      guard let url = URL(string: uri), let image = UIImage(contentsOfFile: url.path), let cgImage = image.cgImage else {
        throw RecognitionError.invalidImage
      }

      return try await withCheckedThrowingContinuation { continuation in
        let request = VNRecognizeTextRequest { request, error in
          if let error {
            continuation.resume(throwing: error)
            return
          }
          let observations = request.results as? [VNRecognizedTextObservation] ?? []
          let blocks: [[String: Any]] = observations.compactMap { observation in
            guard let candidate = observation.topCandidates(1).first else { return nil }
            let box = observation.boundingBox
            // Vision 좌표는 좌하단 기준이므로 React Native 화면용 좌상단 기준으로 바꾼다.
            return ["text": candidate.string, "x": box.origin.x, "y": 1 - box.origin.y - box.height, "width": box.width, "height": box.height]
          }
          continuation.resume(returning: blocks)
        }
        request.recognitionLevel = .accurate
        request.usesLanguageCorrection = false
        request.recognitionLanguages = languageHints.compactMap { code in
          switch code {
          case "ko": return "ko-KR"
          case "en": return "en-US"
          case "ja": return "ja-JP"
          case "zh": return "zh-Hans"
          default: return nil
          }
        }
        let handler = VNImageRequestHandler(cgImage: cgImage, orientation: image.imageOrientation.cgImagePropertyOrientation)
        DispatchQueue.global(qos: .userInitiated).async {
          do { try handler.perform([request]) } catch { continuation.resume(throwing: error) }
        }
      }
    }
  }
}

private enum RecognitionError: Error { case invalidImage }

private extension UIImage.Orientation {
  var cgImagePropertyOrientation: CGImagePropertyOrientation {
    switch self {
    case .up: return .up
    case .upMirrored: return .upMirrored
    case .down: return .down
    case .downMirrored: return .downMirrored
    case .left: return .left
    case .leftMirrored: return .leftMirrored
    case .right: return .right
    case .rightMirrored: return .rightMirrored
    @unknown default: return .up
    }
  }
}
