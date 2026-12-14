/** Guías de columna de la grilla de 12, visibles y muy finas, detrás del contenido. */
export function Guias() {
  return (
    <div className="guias" aria-hidden="true">
      <div className="cont">
        <div className="gg">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
