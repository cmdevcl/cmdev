// Cálculos derivados del contenido de src/data/profile.ts. No agrega datos nuevos.
import { fechaCV, proyectos, trayectoria, type Etapa, type Proyecto } from "@/data/profile";

const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];

/** AAAA-MM a número de mes absoluto. */
export const ym = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return y * 12 + (m - 1);
};

const fmtYM = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return `${MES[m - 1]} ${y}`;
};

export const periodo = (e: Etapa) =>
  e.aprox
    ? `${e.inicio.slice(0, 4)} a ${e.fin ? e.fin.slice(0, 4) : "la fecha"}`
    : `${fmtYM(e.inicio)} a ${e.fin ? fmtYM(e.fin) : "la fecha"}`;

export const nombreCorto = (e: Etapa) => e.corto ?? e.empresa;

export const FIN = ym(fechaCV);
export const INICIO = Math.min(...trayectoria.map((e) => ym(e.inicio)));
const RANGO = Math.max(1, FIN - INICIO);

/** Posición y largo de la barra de una etapa, en % del eje. */
export const barra = (e: Etapa) => {
  const ini = ym(e.inicio);
  const fin = e.fin ? ym(e.fin) : FIN;
  return { left: ((ini - INICIO) / RANGO) * 100, width: Math.max(1.2, ((fin - ini) / RANGO) * 100) };
};

/** Marcas de año del eje (cada enero). */
export const anios = (() => {
  const out: { y: number; x: number }[] = [];
  for (let y = Math.floor(INICIO / 12) + 1; y <= Math.floor(FIN / 12); y++) {
    out.push({ y, x: ((y * 12 - INICIO) / RANGO) * 100 });
  }
  return out;
})();

export const fechaCVCorta = fmtYM(fechaCV);

/** Etapas de la más antigua a la más reciente. */
export const cronologia = [...trayectoria].sort((a, b) => ym(a.inicio) - ym(b.inicio));

/** Las ocho tecnologías más repetidas: primero por etapas, después por proyectos. */
export const tecnologiasTop = (() => {
  const cuenta = new Map<string, { e: number; p: number }>();
  const sumar = (t: string, k: "e" | "p") => {
    const o = cuenta.get(t) ?? { e: 0, p: 0 };
    o[k]++;
    cuenta.set(t, o);
  };
  trayectoria.forEach((e) => new Set(e.tecnologias).forEach((t) => sumar(t, "e")));
  proyectos.forEach((p) => new Set(p.tecnologias).forEach((t) => sumar(t, "p")));
  return [...cuenta.entries()]
    .sort((a, b) => b[1].e - a[1].e || b[1].p - a[1].p || a[0].localeCompare(b[0], "es"))
    .slice(0, 8)
    .map(([t]) => t);
})();

/** Industrias de etapas y proyectos, de la más frecuente a la menos; "Varias" al final. */
export const industriasFiltro = (() => {
  const cuenta = new Map<string, number>();
  [...trayectoria, ...proyectos].forEach((x) => cuenta.set(x.industria, (cuenta.get(x.industria) ?? 0) + 1));
  return [...cuenta.keys()].sort(
    (a, b) =>
      Number(a === "Varias") - Number(b === "Varias") ||
      (cuenta.get(b) ?? 0) - (cuenta.get(a) ?? 0) ||
      a.localeCompare(b, "es"),
  );
})();

export interface Filtro {
  ind: string | null;
  tec: string | null;
}

export const coincideEtapa = (f: Filtro, e: Etapa) =>
  (!f.ind || e.industria === f.ind) && (!f.tec || e.tecnologias.includes(f.tec));

export const coincideProyecto = (f: Filtro, p: Proyecto) =>
  (!f.ind || p.industria === f.ind) && (!f.tec || p.tecnologias.includes(f.tec));

export const plural = (n: number, uno: string, varios: string) => (n === 1 ? `1 ${uno}` : `${n} ${varios}`);
