import Link from "next/link";
import { persona } from "@/data/profile";
import { Guias } from "@/components/Guias";
import { InformePanel } from "@/components/InformePanel";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="h-nombre">
      <Guias />
      <div className="cont sobre">
        <div className="g12">
          <div className="h-izq">
            <h1 className="nombre" id="h-nombre">
              {persona.nombreCorto}
            </h1>
            <p className="cargo">
              {persona.cargo}, {persona.bajada}
            </p>
            <p className="titular">{persona.titular}</p>
            <p className="bajada">{persona.bajadaPortada}</p>
            <div className="acciones">
              <Link className="btn" href="/#trabajo">
                Ver trabajo
              </Link>
              <Link className="btn btn--sec" href={persona.cvPdf} prefetch={false} target="_blank">
                Descargar CV (PDF)
              </Link>
            </div>
            <p className="correo-h">
              <a href={`mailto:${persona.correo}`}>{persona.correo}</a>
            </p>
          </div>
          <div className="h-der">
            <InformePanel />
          </div>
        </div>
      </div>
    </section>
  );
}
