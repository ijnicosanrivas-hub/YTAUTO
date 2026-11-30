import { useEffect, useState } from "react";
import { api, getToken } from "../api";
import { figureImage } from "../channels";
import { avatarFor } from "../minifig/avatars";
import type { PersonaRef } from "../types";
import { Portrait } from "./Portrait";
import { faceStyle, type FaceBox } from "./faceCrop";

interface FigureInfo { w: number; h: number; face?: FaceBox }
const figureCache = new Map<string, Promise<Record<string, FigureInfo>>>();
/** Datos de los recortes del perfil (una sola petición por perfil y sesión). */
function profileFigures(theme: string): Promise<Record<string, FigureInfo>> {
  let p = figureCache.get(theme);
  if (!p) {
    p = api.get<Record<string, FigureInfo>>(`/api/profiles/${theme}/figures`).catch(() => ({}));
    figureCache.set(theme, p);
  }
  return p;
}

/** Cara de un personaje: su imagen (recortada a la cabeza) si el perfil la tiene; si no, su icono sobre su color. */
export function Face({ theme, agent, persona, size = 44, image = true, ring }: {
  theme: string; agent: string; persona: PersonaRef | null | undefined; size?: number; image?: boolean; ring?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [info, setInfo] = useState<FigureInfo | null>(null);
  useEffect(() => setFailed(false), [theme, agent]); // otra imagen: se vuelve a intentar
  useEffect(() => {
    let live = true;
    setInfo(null);
    if (image) void profileFigures(theme).then((r) => { if (live) setInfo(r[agent] ?? null); });
    return () => { live = false; };
  }, [theme, agent, image]);
  const color = persona?.color ?? "#64748b";
  const style: React.CSSProperties = { width: size, height: size, borderColor: ring ?? color, ["--face" as string]: color };
  const showImg = image && !failed;
  const spec = avatarFor(theme, agent);
  return (
    <span className="face" style={style} title={persona?.character}>
      {showImg ? (
        <img src={figureImage(theme, agent, getToken() || null)} alt={persona?.character ?? agent} onError={() => setFailed(true)} draggable={false}
          className={info?.face ? "fit" : undefined}
          style={info?.face ? (({ width, left, top }) => ({ width, left, top }))(faceStyle(info.face, info.w, info.h, size)) : undefined} />
      ) : spec ? (
        <Portrait spec={spec} bg={color} />
      ) : (
        <span className="face-glyph" style={{ fontSize: size * 0.5 }} aria-hidden>{persona?.glyph ?? "🎬"}</span>
      )}
    </span>
  );
}
