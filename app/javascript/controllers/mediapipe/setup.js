import { PoseLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

let poseLandmarker = undefined;

const createPoseLandmarker = async () => {
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
  );
  poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: `https://storage.app/assets/mediapipe/pose_landmarker_heavy.task`,
      delegate: "GPU"
    },
    runningMode: "IMAGE",
    numPoses: 1
  });
};

const detectPose = (imageElement) => {
  if (!poseLandmarker) {
    console.error("PoseLandmarker is not initialized.");
    return null;
  }
  const result = poseLandmarker.detect(imageElement);
  return result;
};

createPoseLandmarker();

export { createPoseLandmarker, detectPose };
