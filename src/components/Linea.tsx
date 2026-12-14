import { trayectoria, type Etapa } from "@/data/profile";
import { anios, barra, fechaCVCorta, nombreCorto, periodo } from "@/lib/cv";

interface Props {
  /** Cada fila enlaza a su etapa (#etapa-id). */
  enlaces?: boolean;
  /** Versión de la portada: la etapa actual va en el acento. */
  hero?: boolean;
  /** Marca de coincidencia por etapa para los filtros cruzados. */
  coincide?: (e: Etapa) => boolean;
}

/** Línea de tiempo: el largo de cada barra es la duración real de la etapa. */
export function Linea({ enlaces, hero, coincide }: Props) {
  return (
    <ol className={hero ? "tl tl--hero" : "tl"}>
      {trayectoria.map((e, i) => {
        const b = barra(e);
        const contenido = (
          <>
            <span className="tl-lab">
              <span className="tl-n">{nombreCorto(e)}</span>
              <span className="tl-p">{periodo(e)}</span>
            </span>
            <span className="tl-pista" aria-hidden="true">
              {anios.map((a) => (
                <span key={a.y} className="tl-gl" style={{ left: `${a.x.toFixed(2)}%` }} />
              ))}
              <span
                className={e.aprox ? "tl-barra aprox" : "tl-barra"}
                style={{ left: `${b.left.toFixed(2)}%`, width: `${b.width.toFixed(2)}%` }}
              />
            </span>
          </>
        );
        const m = coincide ? (coincide(e) ? "1" : "0") : undefined;
        return (
          <li key={e.id}>
            {enlaces ? (
              <a className="tl-fila" href={`#etapa-${e.id}`} data-m={m}>
                {contenido}
              </a>
            ) : (
              <div className={hero && i === 0 && !e.fin ? "tl-fila actual" : "tl-fila"} data-m={m}>
                {contenido}
              </div>
            )}
          </li>
        );
      })}
      <li className="tl-eje" aria-hidden="true">
        <span />
        <span className="tl-pista">
          {anios.map((a) => (
            <span key={a.y} className="tl-an" style={{ left: `${a.x.toFixed(2)}%` }}>
              {a.y}
            </span>
          ))}
          <span className="tl-an fin">{fechaCVCorta}</span>
        </span>
      </li>
    </ol>
  );
}
