import { Controller } from "@hotwired/stimulus"
import { createPoseLandmarker, detectPose } from "./mediapipe/setup";
import { PoseLandmarker } from "@mediapipe/tasks-vision";

const notices = {
    have_result: "Pose landmarks detected from this image.",
    no_result: "No pose landmarks detected from this image.",
    loaded: "PoseLandmarker is loaded. You can upload now.",
    loading: "Loading PoseLandmarker model, please wait..."
  }

export default class extends Controller {
  static targets = ["input", "preview", "notice"]

  initialize() {
    this.noticeTarget.textContent = notices.loading;
    createPoseLandmarker().then(() => {
      this.noticeTarget.textContent = notices.loaded;
    });
  }

  connect() {
    console.log("Hello from previews controller")
  }

  preview() {
    let input = this.inputTarget;
    let preview = this.previewTarget;
    let file = input.files[0];
    let reader = new FileReader();
    let notice = this.noticeTarget;


    if (file) {
      reader.readAsDataURL(file);
      reader.onloadend = async function() {
        preview.src = reader.result;
        preview.onload = async function() {
          const result = await detectPose(preview);
          if (result.landmarks.length > 0) {
            notice.textContent = notices.have_result;
          } else {
            notice.textContent = notices.no_result;
          }
        };
      };
    } else {
      preview.src = "";
    }
  }
}
