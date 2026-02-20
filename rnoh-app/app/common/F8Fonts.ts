import { Platform, Dimensions } from "react-native";

const DEVICE_SCALE = Dimensions.get("window").width / 375;

const DEFAULT_FONT = "System"; // Optimized for OpenHarmony
const SECONDARY_FONT = "System";

/* utils ==================================================================== */

export function fontWithWeight(
  family: string = DEFAULT_FONT,
  weight: string = "regular"
): string {
  // In modern RN, weight is handled via style properties like fontWeight
  return family;
}

export function normalize(size: number): number {
  return Math.round(DEVICE_SCALE * size);
}

export function lineHeight(
  val: number = 1,
  scale: number = 1,
  normalized: boolean = true
): number {
  let adjusted = normalized ? normalize(val) : val;
  return Math.round(Platform.OS === "android" ? adjusted * scale : adjusted);
}

/* export =================================================================== */

export default {
  default: DEFAULT_FONT,
  helvetica: DEFAULT_FONT,
  basis: SECONDARY_FONT,
  h1: DEFAULT_FONT,
  h2: DEFAULT_FONT,
  h3: DEFAULT_FONT,
  h4: DEFAULT_FONT,
  p: DEFAULT_FONT,
  button: DEFAULT_FONT,

  fontWithWeight,
  lineHeight,
  normalize
};
