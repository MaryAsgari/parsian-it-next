# Third-party files in this folder

| File | Source | Licence |
|---|---|---|
| runtime/vision_bundle.js, runtime/vision_wasm_internal.* | npm @mediapipe/tasks-vision 0.10.21 | Apache-2.0 |
| runtime/ort.wasm.min.js, runtime/ort-wasm-simd-threaded.* | npm onnxruntime-web 1.20.1 | MIT |
| models/hair_segmenter.tflite | Google MediaPipe hair segmentation model, taken from npm mtr-hair-segmentation 1.0.0 (package ISC) | Apache-2.0 (MediaPipe model) |
| models/modnet.onnx | MODNet, Xenova/modnet quantized ONNX (npm sts-rmbg-modnet 1.0.0) | Apache-2.0 |

All files are byte-identical to the ones used by the Claude demo artifact (checked by SHA-256).
