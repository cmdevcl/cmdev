import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Credenciales, Pie } from "@/components/Secciones";
import { especialidades, fechaCVTexto, habilidades, persona, trayectoria } from "@/data/profile";
import { periodo } from "@/lib/cv";

export const metadata: Metadata = {
  title: "CV de Carlos Muñoz, Data & BI Solutions Lead",
  description: "Currículum de Carlos Muñoz Carrasco: experiencia, especialidades, certificaciones, formación y stack.",
};

export default function CvPage() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Nav pagina="cv" />
      <main id="contenido" tabIndex={-1}>
        <div className="cont cvp">
          <header className="cvp-cab">
            <h1 className="nombre">{persona.nombre}</h1>
            <p className="cargo">
              {persona.cargo}, {persona.bajada}
            </p>
            <p className="bajada">{persona.perfil[0]}</p>
            <p className="cvp-datos">
              <span>{persona.ciudad}</span>
              <a href={`mailto:${persona.correo}`}>{persona.correo}</a>
              <a href={`https://${persona.linkedin}`} target="_blank" rel="noopener noreferrer">
                {persona.linkedin}
              </a>
            </p>
            <div className="acciones">
              <Link className="btn" href={persona.cvPdf} prefetch={false} target="_blank">
                Descargar CV en PDF
              </Link>
            </div>
          </header>

          <section className="cvp-bloque" aria-labelledby="cv-exp">
            <h2 id="cv-exp">Experiencia</h2>
            <div className="etapas" style={{ marginTop: 12 }}>
              {trayectoria.map((e) => (
                <article className="et" key={e.id}>
                  <div className="et-cab">
                    <h3>{e.empresa}</h3>
                    <p className="et-cargo">{e.cargo}</p>
                    <p className="et-meta">
                      {[periodo(e), `${e.lugar}, ${e.modalidad}`, e.area].filter(Boolean).map((x) => (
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
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cvp-bloque g12" aria-labelledby="cv-esp">
            <h2 className="col-izq" id="cv-esp">
              Especialidades
            </h2>
            <ul className="col-der">
              {especialidades.map((s) => (
                <li className="fila2" key={s.nombre}>
                  <h3>{s.nombre}</h3>
                  <p>{s.texto}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="cvp-bloque g12" aria-labelledby="cv-hab">
            <h2 className="col-izq" id="cv-hab">
              Habilidades profesionales
            </h2>
            <ul className="col-der vinetas">
              {habilidades.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
          <p className="gantt-nota">Datos del CV al {fechaCVTexto}.</p>
        </div>
        <Credenciales />
      </main>
      <Pie />
    </>
  );
}
