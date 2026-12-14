"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { proyectos, trayectoria, type Proyecto } from "@/data/profile";
import {
  coincideEtapa,
  coincideProyecto,
  cronologia,
  industriasFiltro,
  nombreCorto,
  periodo,
  plural,
  tecnologiasTop,
  type Filtro,
} from "@/lib/cv";
import { Guias } from "@/components/Guias";
import { Linea } from "@/components/Linea";

const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function mensaje(f: Filtro) {
  const activo = Boolean(f.ind || f.tec);
  if (!activo) return { activo, texto: `Sin filtro: ${proyectos.length} proyectos y ${trayectoria.length} etapas.` };
  const np = proyectos.filter((p) => coincideProyecto(f, p)).length;
  const ne = trayectoria.filter((e) => coincideEtapa(f, e)).length;
  const etiqueta = [f.ind, f.tec].filter(Boolean).join(" y ");
  if (np + ne === 0) return { activo, texto: `${etiqueta}: ningún proyecto ni etapa coincide.` };
  return {
    activo,
    texto: `${etiqueta}: ${plural(np, "proyecto", "proyectos")} y ${plural(ne, "etapa", "etapas")} coinciden.`,
  };
}

/** Flechas, Inicio y Fin recorren los botones de un grupo de filtros. */
function navegar(ev: KeyboardEvent<HTMLDivElement>) {
  const bs = Array.from(ev.currentTarget.querySelectorAll("button"));
  const i = bs.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  let k: number | null = null;
  if (ev.key === "ArrowRight" || ev.key === "ArrowDown") k = (i + 1) % bs.length;
  else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") k = (i - 1 + bs.length) % bs.length;
  else if (ev.key === "Home") k = 0;
  else if (ev.key === "End") k = bs.length - 1;
  if (k !== null) {
    ev.preventDefault();
    bs[k].focus();
  }
}

/** 150 cuadrados, uno por informe del estándar. */
function Cuadros() {
  return (
    <span className="cuad-w">
      <svg className="cuad" viewBox="0 0 192 127" aria-hidden="true">
        {Array.from({ length: 150 }, (_, i) => (
          <rect key={i} x={(i % 15) * 13} y={Math.floor(i / 15) * 13} width="10" height="10" rx="1" />
        ))}
      </svg>
      <span className="cuad-t">Cada cuadrado es un informe: 150 de los más de 150.</span>
    </span>
  );
}

/**
 * Trabajo y Trayectoria con filtros cruzados, como en Power BI: lo que coincide
 * se destaca en el acento y el resto se atenúa sin esconderse.
 */
export function TrabajoTrayectoria() {
  const [filtro, setFiltro] = useState<Filtro>({ ind: null, tec: null });
  const [abierto, setAbierto] = useState<Proyecto | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const cerrarBtn = useRef<HTMLButtonElement>(null);
  const ultimoTile = useRef<HTMLButtonElement | null>(null);

  const m = mensaje(filtro);
  const limpiar = () => setFiltro({ ind: null, tec: null });
  const alternar = (g: keyof Filtro, v: string) => setFiltro((f) => ({ ...f, [g]: f[g] === v ? null : v }));

  useEffect(() => {
    const onKey = (ev: globalThis.KeyboardEvent) => {
      if (ev.key === "Escape" && !dlg.current?.open) setFiltro((f) => (f.ind || f.tec ? { ind: null, tec: null } : f));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function abrir(p: Proyecto, tile: HTMLButtonElement) {
    const d = dlg.current;
    if (!d) return;
    ultimoTile.current = tile;
    const pasar = () => {
      flushSync(() => setAbierto(p));
      tile.style.viewTransitionName = "";
      d.style.viewTransitionName = "proy";
      d.showModal();
      cerrarBtn.current?.focus();
    };
    if (document.startViewTransition && !reducido()) {
      tile.style.viewTransitionName = "proy";
      document.startViewTransition(pasar).finished.finally(() => {
        d.style.viewTransitionName = "";
      });
    } else pasar();
  }

  function cerrar(volver = true) {
    const d = dlg.current;
    if (!d?.open) return;
    const tile = ultimoTile.current;
    const fin = () => {
      d.style.viewTransitionName = "";
      if (tile) {
        tile.style.viewTransitionName = "";
        if (volver) tile.focus({ preventScroll: true });
      }
    };
    if (document.startViewTransition && !reducido() && tile && volver) {
      d.style.viewTransitionName = "proy";
      document
        .startViewTransition(() => {
          d.style.viewTransitionName = "";
          tile.style.viewTransitionName = "proy";
          d.close();
        })
        .finished.finally(fin);
    } else {
      d.close();
      fin();
    }
  }

  const chips = (g: keyof Filtro, valores: string[], cuenta: (v: string) => number) =>
    valores.map((v) => {
      const n = cuenta(v);
      return (
        <button key={v} className="chip" type="button" aria-pressed={filtro[g] === v} onClick={() => alternar(g, v)}>
          {v}
          <span className="n" aria-hidden="true">
            {n}
          </span>
          <span className="sr">, {plural(n, "coincidencia", "coincidencias")}</span>
        </button>
      );
    });

  const hitT = (t: string) => (filtro.tec === t ? "hit" : undefined);
  const etapaDe = (p: Proyecto) => trayectoria.find((e) => e.id === p.etapa);

  return (
    <div className="zona" data-filtro={m.activo ? "1" : "0"}>
      <section className="sec trabajo" id="trabajo" aria-labelledby="t-trabajo">
        <Guias />
        <div className="cont sobre">
          <div className="g12 cab">
            <h2 className="t-sec" id="t-trabajo">
              Trabajo
            </h2>
            <p className="lede">
              Elige una industria o una tecnología. Lo que coincide se destaca en naranja y el resto se atenúa, sin
              esconderse. Esc limpia el filtro.
            </p>
          </div>
          <div className="filtros" role="group" aria-label="Filtros cruzados de trabajo y trayectoria">
            <div className="fgrupo">
              <span className="flab" id="lab-ind">
                Industria
              </span>
              <div className="fchips" role="group" aria-labelledby="lab-ind" onKeyDown={navegar}>
                {chips(
                  "ind",
                  industriasFiltro,
                  (v) =>
                    trayectoria.filter((e) => e.industria === v).length + proyectos.filter((p) => p.industria === v).length,
                )}
              </div>
            </div>
            <div className="fgrupo">
              <span className="flab" id="lab-tec">
                Tecnología
              </span>
              <div className="fchips" role="group" aria-labelledby="lab-tec" onKeyDown={navegar}>
                {chips(
                  "tec",
                  tecnologiasTop,
                  (v) =>
                    trayectoria.filter((e) => e.tecnologias.includes(v)).length +
                    proyectos.filter((p) => p.tecnologias.includes(v)).length,
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="festado sobre">
          <div className="cont">
            <p className="fmsg" role="status" aria-live="polite">
              {m.texto}
            </p>
            {m.activo && (
              <button className="enlace" type="button" onClick={limpiar}>
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
        <div className="cont sobre">
          <ul className="mosaico">
            {proyectos.map((p) => {
              const etapa = etapaDe(p);
              return (
                <li key={p.id} className={`proy p-${p.id}`} data-m={coincideProyecto(filtro, p) ? "1" : "0"}>
                  <button
                    className="tile"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(ev) => abrir(p, ev.currentTarget)}
                  >
                    <span className="tp">{p.tipo}</span>
                    <span className="tt">{p.titulo}</span>
                    <span className="tr">{p.resumen}</span>
                    {p.id === "estandar" && <Cuadros />}
                    <span className="tm">
                      <b className={filtro.ind === p.industria ? "hit" : undefined}>{p.industria}</b>
                      {etapa ? `, ${nombreCorto(etapa)}` : ", prueba técnica pública"}
                      <br />
                      {p.tecnologias.map((t, i) => (
                        <span key={t}>
                          {i > 0 && ", "}
                          <span className={hitT(t)}>{t}</span>
                        </span>
                      ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mx-bloque g12">
            <div className="mx-ayuda">
              <h3>Tecnología por etapa</h3>
              <p className="mx-nota">
                Una celda marcada significa que esa etapa usó la tecnología. Son las ocho más repetidas, sin porcentajes
                inventados.
              </p>
            </div>
            <div className="mx-wrap">
              <table className="mx">
                <caption className="sr">Tecnología por etapa: celda marcada si la etapa usó la tecnología</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr">Tecnología</span>
                    </th>
                    {cronologia.map((e) => (
                      <th key={e.id} scope="col" data-m={coincideEtapa(filtro, e) ? "1" : "0"}>
                        <span>{nombreCorto(e)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tecnologiasTop.map((t) => (
                    <tr key={t}>
                      <th scope="row" data-m={!filtro.tec || filtro.tec === t ? "1" : "0"}>
                        {t}
                      </th>
                      {cronologia.map((e) => {
                        const usa = e.tecnologias.includes(t);
                        const mm = coincideEtapa(filtro, e) && (!filtro.tec || filtro.tec === t);
                        return (
                          <td key={e.id} data-u={usa ? "1" : "0"} data-m={mm ? "1" : "0"}>
                            <span className="mx-m" aria-hidden="true" />
                            <span className="sr">{usa ? "La etapa la usó" : "No la usó"}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="sec tray" id="trayectoria" aria-labelledby="t-tray">
        <div className="cont">
          <div className="g12 cab">
            <h2 className="t-sec" id="t-tray">
              Trayectoria
            </h2>
            <p className="lede">
              Seis etapas desde diciembre de 2022. El largo de cada barra es la duración real, y cada fila lleva a su
              detalle.
            </p>
          </div>
          {m.activo && (
            <p className="eco">
              <span>Filtro activo. {m.texto}</span>
              <button className="enlace" type="button" onClick={limpiar}>
                Limpiar filtros
              </button>
            </p>
          )}
          <div className="gantt">
            <Linea enlaces coincide={(e) => coincideEtapa(filtro, e)} />
            <p className="gantt-nota">
              <span className="leyenda">
                <i className="l-apr" />
                Fechas aproximadas, solo años
              </span>
              <span>Las etapas se cruzan en el tiempo: la consultoría independiente corrió junto a otras.</span>
            </p>
          </div>
          <div className="etapas">
            {trayectoria.map((e) => (
              <article
                key={e.id}
                className="et"
                id={`etapa-${e.id}`}
                tabIndex={-1}
                aria-labelledby={`et-t-${e.id}`}
                data-m={coincideEtapa(filtro, e) ? "1" : "0"}
              >
                <div className="et-cab">
                  <h3 id={`et-t-${e.id}`}>{e.empresa}</h3>
                  <p className="et-cargo">{e.cargo}</p>
                  <p className="et-meta">
                    {[periodo(e), `${e.lugar}, ${e.modalidad}`, e.industria, e.area].filter(Boolean).map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </p>
                </div>
                <div className="et-cuerpo">
                  <ul className="vinetas">
                    {e.logros.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <ul className="et-tec" aria-label="Tecnologías">
                    {e.tecnologias.map((t) => (
                      <li key={t} className={hitT(t)}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <dialog
        className="dlg"
        ref={dlg}
        aria-labelledby="dlg-t"
        onCancel={(ev) => {
          ev.preventDefault();
          cerrar();
        }}
        onClick={(ev) => {
          if (ev.target === ev.currentTarget) cerrar();
        }}
      >
        {abierto && (
          <div className="dlg-in">
            <div className="dlg-cab">
              <p className="dlg-tipo">{abierto.tipo}</p>
              <button className="btn btn--sec" type="button" ref={cerrarBtn} onClick={() => cerrar()}>
                Cerrar
              </button>
            </div>
            <h2 id="dlg-t">{abierto.titulo}</h2>
            <p className="dlg-res">{abierto.resumen}</p>
            <ul className="vinetas dlg-det">
              {abierto.detalle.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <dl className="dlg-meta">
              <div>
                <dt>Industria</dt>
                <dd>{abierto.industria}</dd>
              </div>
              <div>
                <dt>Etapa</dt>
                <dd>
                  {etapaDe(abierto) ? (
                    <a href={`#etapa-${abierto.etapa}`} onClick={() => cerrar(false)}>
                      {`${etapaDe(abierto)!.empresa} (${periodo(etapaDe(abierto)!)})`}
                    </a>
                  ) : (
                    "Prueba técnica, publicada en GitHub"
                  )}
                </dd>
              </div>
              <div>
                <dt>Tecnologías</dt>
                <dd>{abierto.tecnologias.join(", ")}</dd>
              </div>
            </dl>
            {abierto.enlace && (
              <a className="btn" href={abierto.enlace} target="_blank" rel="noopener noreferrer">
                Ver el código en GitHub
              </a>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
