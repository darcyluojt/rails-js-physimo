import { Controller } from "@hotwired/stimulus"
import {
  PoseLandmarker,
  FilesetResolver,
  DrawingUtils
} from "@mediapipe/tasks-vision"
import { initialize } from "esbuild";

// Connects to data-controller="media"
export default class extends Controller {
  static targets = ["photo"]
  connect() {
    console.log("Hello from media controller")
    console.log(this.photoTarget)
  }

  overlay() {
    console.log("Overlay function called")
    console.log(this.photoTarget)
  }
  // let poseLandmarker: PoseLandmarker = undefined;

  // let enableWebcamButton: HTMLButtonElement;
  // let webcamRunning: Boolean = false;

//   initialize() {
//     let runningMode = "IMAGE";
//     const vision = await FilesetResolver.forVisionTasks(
//       "./node_modules/@mediapipe/tasks-vision/wasm"
//     );
//     poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
//     baseOptions: {
//       modelAssetPath: app/assets/mediapipe/pose_landmarker_heavy.task,
//       delegate: "GPU"
//     },
//     runningMode: runningMode,
//     numPoses: 1
//   });
// }

//   overlay() {
//      poseLandmarker.detect(event.target, (result) => {
//     const canvas = document.createElement("canvas");
//     canvas.setAttribute("class", "canvas");
//     canvas.setAttribute("width", event.target.naturalWidth + "px");
//     canvas.setAttribute("height", event.target.naturalHeight + "px");
//     canvas.style =
//       "left: 0px;" +
//       "top: 0px;" +
//       "width: " +
//       event.target.width +
//       "px;" +
//       "height: " +
//       event.target.height +
//       "px;";

//   }


}
