"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { cifras, fechaCVTexto, trayectoria } from "@/data/profile";
import { nombreCorto } from "@/lib/cv";
import { Linea } from "@/components/Linea";

// useLayoutEffect avisa en el servidor; en el export estático solo corre en el navegador.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Filas del CV "en crudo", en orden alfabético, como llegarían de una planilla. */
const crudas = [...trayectoria]
  .map((e, j) => ({ e, j }))
  .sort((a, b) => a.e.empresa.localeCompare(b.e.empresa, "es"));
const TOP_CRUDO = (i: number) => 52 + i * 70;

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eo = (t: number) => 1 - Math.pow(1 - t, 3);

type Fase = "final" | "anim" | "crudo";

/**
 * Portada: el CV parte como filas de texto sin ordenar y en unos dos segundos se
 * acomoda en indicadores y línea de tiempo. Todo el movimiento sale de un solo
 * bucle requestAnimationFrame que se detiene fuera de pantalla o con la pestaña oculta.
 * Sin JavaScript, o con movimiento reducido, se ve el informe terminado.
 */
export function InformePanel() {
  const panel = useRef<HTMLElement>(null);
  const cuerpo = useRef<HTMLDivElement>(null);
  const estadoEl = useRef<HTMLSpanElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  // Sin estado de React: el panel lo maneja el bucle de animación y no se vuelve a renderizar.
  const control = useRef<{ accion: () => void } | null>(null);

  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    const p = panel.current;
    const c = cuerpo.current;
    if (!p || !c) return;
    const $$ = <T extends Element>(s: string) => Array.from(p.querySelectorAll<T>(s));

    const filas = $$<HTMLElement>(".cr").map((el, i) => ({
      el,
      c0: el.querySelector<HTMLElement>(".c0")!,
      resto: Array.from(el.querySelectorAll<HTMLElement>(".c1, .c2, .c3, .c4")),
      top: TOP_CRUDO(i),
      j: crudas[i].j,
    }));
    const cab = p.querySelector<HTMLElement>(".cr-h")!;
    const nombres = $$<HTMLElement>(".tl--hero .tl-n");
    const periodos = $$<HTMLElement>(".tl--hero .tl-p");
    const barras = $$<HTMLElement>(".tl--hero .tl-barra").map((el, i) => {
      const left = parseFloat(el.style.left) / 100;
      const width = parseFloat(el.style.width) / 100;
      return { el, left, width, actual: i === 0 && !trayectoria[0].fin };
    });
    const eje = p.querySelector<HTMLElement>(".tl--hero .tl-eje")!;
    const titulo = p.querySelector<HTMLElement>(".tl-t")!;
    const pie = p.querySelector<HTMLElement>(".p-pie")!;
    const kpis = $$<HTMLElement>(".kpi").map((li, i) => ({
      li,
      num: li.querySelector<HTMLElement>(".k-num")!,
      meta: cifras[i].valor,
      v: cifras[i].valor,
      visto: String(cifras[i].valor),
    }));

    const med = { lab: [] as number[], off: 10, pista: 1 };
    const medir = () => {
      const base = c.getBoundingClientRect().top;
      med.lab = nombres.map((n) => n.getBoundingClientRect().top - base);
      if (filas[0]) med.off = filas[0].c0.offsetTop;
      const pista = p.querySelector<HTMLElement>(".tl--hero .tl-pista");
      med.pista = pista?.offsetWidth || 1;
    };

    const pintar = (T: number, dt: number, fin: boolean) => {
      const e = fin ? 1 : ease(cl((T - 0.3) / 1.2));
      filas.forEach((r) => {
        const y = lerp(r.top, (med.lab[r.j] ?? 0) - med.off, e);
        r.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        const a = String(1 - cl(e / 0.4));
        r.resto.forEach((n) => (n.style.opacity = a));
        r.c0.style.color = `color-mix(in srgb, var(--tinta) ${(e * 100).toFixed(0)}%, var(--sec))`;
        r.c0.style.fontWeight = String(Math.round(lerp(450, 600, e)));
      });
      cab.style.opacity = String(1 - cl(e / 0.3));
      barras.forEach((b) => {
        const s = lerp(1 / b.width, 1, e);
        const tx = lerp(-b.left * med.pista, 0, e);
        b.el.style.transform = `translateX(${tx.toFixed(1)}px) scaleX(${s.toFixed(4)})`;
        b.el.style.opacity = String(cl((e - 0.08) / 0.4));
        if (b.actual)
          b.el.style.background = `color-mix(in srgb, var(--acento) ${(cl((e - 0.4) / 0.6) * 100).toFixed(0)}%, var(--marca))`;
      });
      const listoFilas = e >= 1;
      nombres.forEach((n) => (n.style.opacity = listoFilas ? "1" : "0"));
      const pa = String(cl((e - 0.7) / 0.3));
      periodos.forEach((n) => (n.style.opacity = pa));
      eje.style.opacity = String(cl((e - 0.6) / 0.4));
      titulo.style.opacity = String(cl((e - 0.45) / 0.4));
      pie.style.opacity = String(cl((e - 0.5) / 0.4));

      let listo = listoFilas;
      kpis.forEach((k, i) => {
        const st = fin ? 1 : cl((T - (1.0 + 0.08 * i)) / 0.4);
        const a = eo(st);
        k.li.style.opacity = a.toFixed(3);
        k.li.style.transform = `translate3d(0,${((1 - a) * 10).toFixed(1)}px,0)`;
        if (fin) k.v = k.meta;
        else if (st > 0) {
          k.v += (k.meta - k.v) * (1 - Math.exp(-dt * 10));
          if (k.meta - k.v < 0.5) k.v = k.meta;
        } else k.v = 0;
        const txt = String(Math.round(k.v));
        if (k.visto !== txt) {
          k.visto = txt;
          k.num.textContent = txt;
        }
        // La cifra se condensa a medida que se vuelve dato.
        k.num.style.fontStretch = `${(100 - 25 * (k.meta ? k.v / k.meta : 1)).toFixed(1)}%`;
        if (st < 1 || k.v !== k.meta) listo = false;
      });
      return listo;
    };

    let reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setFase = (f: Fase) => {
      p.dataset.fase = f;
      if (estadoEl.current) estadoEl.current.textContent = f === "final" ? "Informe" : "Dato crudo";
      if (boton.current)
        boton.current.textContent = reduce ? (f === "final" ? "Ver el dato crudo" : "Ver el informe") : "Ver de nuevo";
    };

    const st = { T: 0, corriendo: false, visible: true, raf: 0, ultimo: 0 };
    const bucle = (ts: number) => {
      st.raf = 0;
      if (document.hidden || !st.visible || !st.corriendo) {
        st.ultimo = 0;
        return;
      }
      const dt = st.ultimo ? Math.min((ts - st.ultimo) / 1000, 0.05) : 0.016;
      st.ultimo = ts;
      st.T += dt;
      if (pintar(st.T, dt, false)) {
        st.corriendo = false;
        st.ultimo = 0;
        pintar(st.T, dt, true);
        setFase("final");
        return;
      }
      st.raf = requestAnimationFrame(bucle);
    };
    const empujar = () => {
      if (!st.raf && st.corriendo && st.visible && !document.hidden) st.raf = requestAnimationFrame(bucle);
    };

    const mostrarFinal = () => {
      st.corriendo = false;
      medir();
      pintar(99, 1, true);
      setFase("final");
    };
    const mostrarCrudo = () => {
      st.corriendo = false;
      medir();
      kpis.forEach((k) => (k.v = 0));
      pintar(0, 0, false);
      setFase("crudo");
    };
    const reproducir = () => {
      medir();
      st.T = 0;
      kpis.forEach((k) => {
        k.v = 0;
        k.visto = "";
      });
      pintar(0, 0, false);
      setFase("anim");
      st.corriendo = true;
      st.ultimo = 0;
      empujar();
    };

    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    control.current = {
      accion: () => {
        if (!reduce) reproducir();
        else if (p.dataset.fase === "final") mostrarCrudo();
        else mostrarFinal();
      },
    };

    // Estado inicial antes del primer pintado tras hidratar: sin salto visual.
    if (reduce) mostrarFinal();
    else mostrarCrudo();
    root.classList.remove("anim-inicio");

    const onMq = (ev: MediaQueryListEvent) => {
      reduce = ev.matches;
      if (reduce) mostrarFinal();
      else setFase(p.dataset.fase as Fase);
    };
    mq.addEventListener("change", onMq);
    const onVis = () => {
      st.ultimo = 0;
      empujar();
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      medir();
      if (!st.corriendo && p.dataset.fase === "final") pintar(99, 1, true);
    });
    ro.observe(c);
    const io = new IntersectionObserver(
      (es) => {
        st.visible = es[0].isIntersecting;
        if (st.visible) empujar();
      },
      { rootMargin: "0px 0px 15% 0px" },
    );
    io.observe(p);

    let cancelado = false;
    if (!reduce) {
      const espera = Promise.race([
        document.fonts ? document.fonts.ready : Promise.resolve(),
        new Promise((r) => setTimeout(r, 700)),
      ]);
      espera.then(() => {
        if (!cancelado && !reduce) reproducir();
      });
    }

    return () => {
      cancelado = true;
      if (st.raf) cancelAnimationFrame(st.raf);
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <section className="panel" ref={panel} data-fase="final" aria-labelledby="p-tit">
      <div className="p-cab">
        <h2 id="p-tit">Trayectoria en un informe</h2>
        <div className="p-der">
          <span className="estado" aria-hidden="true" ref={estadoEl}>
            Informe
          </span>
          <button className="btn btn--sec" type="button" ref={boton} onClick={() => control.current?.accion()}>
            Ver de nuevo
          </button>
        </div>
      </div>
      <div className="p-cuerpo" ref={cuerpo}>
        <div className="informe">
          <ul className="kpis">
            {cifras.map((c) => (
              <li className="kpi" key={c.unidad}>
                <p className="k-cifra" aria-hidden="true">
                  {c.prefijo && <span className="k-pre">{c.prefijo}</span>}
                  <span className="k-num">{c.valor}</span>
                  <span className="k-uni">{c.unidad}</span>
                </p>
                <p className="sr">{`${c.prefijo ? c.prefijo + " " : ""}${c.valor} ${c.unidad}`}</p>
                <p className="k-txt">{c.texto}</p>
                <p className="k-fte">Fuente: {c.fuente}</p>
              </li>
            ))}
          </ul>
          <p className="tl-t">Seis etapas. El largo de cada barra es la duración real.</p>
          <Linea hero />
        </div>
        <div className="crudo" aria-hidden="true">
          <div className="cr-h">
            <span>empresa</span>
            <span>periodo</span>
            <span className="c2">industria</span>
            <span>tecnologias</span>
          </div>
          {crudas.map(({ e }, i) => (
            <div className="cr" key={e.id} style={{ transform: `translate3d(0,${TOP_CRUDO(i)}px,0)` }}>
              <span className="c0">{nombreCorto(e)}</span>
              <span className="c1">{`${e.inicio} / ${e.fin ?? "null"}`}</span>
              <span className="c2">{e.industria}</span>
              <span className="c3">{e.tecnologias.join(", ")}</span>
              <span className="c4">{`${e.cargo}. ${e.logros[0]}`}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-pie">
        <span>Fuente: CV al {fechaCVTexto}</span>
        <span className="leyenda">
          <i className="l-act" />
          Cargo actual
        </span>
        <span className="leyenda">
          <i className="l-apr" />
          Fechas aproximadas, solo años
        </span>
      </div>
    </section>
  );
}
