import { Controller } from "@hotwired/stimulus"
export { createPoseLandmarker } from "./mediapipe/setup.js"

// Connects to data-controller="media"
export default class extends Controller {
  static targets = ["photo"]

  initialize() {
    createPoseLandmarker()
  }

  connect() {
    console.log("Hello from media controller")
    console.log(this.photoTarget)
  }

  overlay() {
    console.log("Overlay function called")
    console.log(this.photoTarget)
  }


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
