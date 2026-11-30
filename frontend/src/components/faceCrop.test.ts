import { describe, expect, it } from "vitest";
import { faceStyle } from "./faceCrop";

describe("faceStyle", () => {
  it("centra la cabeza en el avatar y la escala a su ancho", () => {
    const s = faceStyle([0.5, 0.4, 0.5], 200, 200, 50, 1);
    expect(s.width).toBe(100);           // la cabeza (50 % de la imagen) mide lo mismo que el avatar
    expect(s.left).toBe(25 - 50);        // centro x de la cabeza en el centro del avatar
    expect(s.top).toBe(25 - 40);
  });
  it("respeta la proporción de la imagen", () => {
    const s = faceStyle([0.5, 0.5, 0.5], 100, 300, 40, 1);
    expect(s.top).toBeCloseTo(20 - 0.5 * 240);
  });
});
