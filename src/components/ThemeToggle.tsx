"use client";

import { useEffect, useState } from "react";

const esOscuro = () => {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};

export function ThemeToggle() {
  const [oscuro, setOscuro] = useState(false);

  useEffect(() => {
    const sync = () => setOscuro(esOscuro());
    sync();
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function cambiar() {
    const nuevo = esOscuro() ? "light" : "dark";
    document.documentElement.dataset.theme = nuevo;
    try {
      localStorage.setItem("theme", nuevo);
    } catch {}
    setOscuro(nuevo === "dark");
  }

  return (
    <button
      type="button"
      className="icono"
      onClick={cambiar}
      aria-label={oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 0 0 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}

/**
 * Script en línea que corre antes del primer pintado: aplica el tema guardado
 * (si no hay, manda la preferencia del sistema) y marca si la portada animará.
 */
export const themeInitScript = `
(function () {
  var d = document.documentElement;
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
  } catch (e) {}
  try {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('anim-inicio');
  } catch (e) {}
})();
`;
