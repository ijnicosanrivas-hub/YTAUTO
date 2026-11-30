/** Encaje de la cara de un recorte en el avatar redondo (funciones puras). */
export type FaceBox = [number, number, number]; // centro x, centro y y ancho de la cabeza, en fracciones de la imagen

/** Estilo de la imagen para que la cabeza ocupe el avatar: ancho de cabeza ≈ `fill` del avatar, centrada. */
export function faceStyle(face: FaceBox, w: number, h: number, size: number, fill = 0.95): { width: number; left: number; top: number } {
  const [fx, fy, fs] = face;
  const width = (size * fill) / Math.max(0.05, fs);
  const height = width * (h / Math.max(1, w));
  return { width, left: size / 2 - fx * width, top: size / 2 - fy * height };
}
