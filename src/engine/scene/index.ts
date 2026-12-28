/*
 * 3D scene engine (lazy chunk). Never import this from code that ships in the main bundle;
 * the WebGL check lives in `./webgl` for that reason.
 */
export { type CameraRigHandle, CameraRig } from "./camera-rig";
export { computeFraming, type Framing, type Padding, projector } from "./framing";
export { createLabelElements, LabelLayer, type LabelElements } from "./label-layer";
export { LabelPlacer, LabelProjector, type SceneLabel } from "./labels";
export {
  type PartRole,
  roleColor,
  SCENE_PALETTES,
  type ScenePalette,
  type SceneTheme,
} from "./palette";
export { SceneCanvas, type SceneCanvasProps } from "./scene-canvas";
export { SceneView, type SceneViewProps } from "./scene-view";
