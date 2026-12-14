import Link from "next/link";
import {
  areas,
  certificaciones,
  educacion,
  especialidades,
  fechaCVTexto,
  idiomas,
  industrias,
  persona,
  stack,
} from "@/data/profile";

export function QueHago() {
  return (
    <section className="sec sec--plano qh" id="que-hago" aria-labelledby="t-qh">
      <div className="cont">
        <div className="g12">
          <div className="col-izq">
            <h2 className="t-sec" id="t-qh">
              Qué hago
            </h2>
            <div className="perfil">
              {persona.perfil.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="col-der">
            <ul>
              {especialidades.map((s) => (
                <li className="fila2" key={s.nombre}>
                  <h3>{s.nombre}</h3>
                  <p>{s.texto}</p>
                </li>
              ))}
            </ul>
            <dl>
              <div className="fila2 fila2--chica">
                <dt>Industrias ({industrias.length})</dt>
                <dd>{industrias.join(", ")}</dd>
              </div>
              <div className="fila2 fila2--chica">
                <dt>Áreas ({areas.length})</dt>
                <dd>{areas.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Credenciales() {
  const nCert = certificaciones.reduce((s, c) => s + c.items.length, 0);
  return (
    <section className="sec sec--plano cred" id="credenciales" aria-labelledby="t-cred">
      <div className="cont">
        <div className="g12">
          <div className="col-izq">
            <h2 className="t-sec" id="t-cred">
              Credenciales
            </h2>
            <p className="lede">{nCert} certificaciones, la formación y el stack con el que trabajo.</p>
          </div>
          <div className="col-der">
            <div className="cr-grupo">
              <h3>Certificaciones</h3>
              {certificaciones.map((c) => (
                <div className="fila2" key={c.emisor}>
                  <h3>{c.emisor}</h3>
                  <ul>
                    {c.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="cr-grupo">
              <h3>Educación</h3>
              {educacion.map((x) => (
                <div className="fila2" key={x.titulo}>
                  <h3 className="tab">{x.periodo}</h3>
                  <div>
                    <p className="tinta">{x.titulo}</p>
                    {x.lugar && <p className="sub">{x.lugar}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="cr-grupo">
              <h3>Idiomas</h3>
              {idiomas.map((x) => (
                <div className="fila2" key={x.idioma}>
                  <h3>{x.idioma}</h3>
                  <p className="tinta">{x.nivel}</p>
                </div>
              ))}
            </div>
            <div className="cr-grupo">
              <h3>Stack</h3>
              {stack.map((s) => (
                <div className="fila2" key={s.grupo}>
                  <h3>{s.grupo}</h3>
                  <ul className="enlinea">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contacto() {
  return (
    <section className="sec contacto ct" id="contacto" aria-labelledby="t-ct">
      <div className="cont">
        <div className="g12">
          <div className="ct-izq">
            <h2 className="t-sec" id="t-ct">
              Contacto
            </h2>
            <p className="lede">
              Si tienes un informe que no se sostiene o una arquitectura de datos por ordenar, escríbeme.
            </p>
          </div>
          <div className="ct-der">
            <a className="ct-mail" href={`mailto:${persona.correo}`}>
              {persona.correo}
            </a>
            <ul className="ct-lista">
              <li>
                <a href={`https://${persona.linkedin}`} target="_blank" rel="noopener noreferrer">
                  <span className="k">LinkedIn</span>
                  <span className="v">{persona.linkedin}</span>
                </a>
              </li>
              <li>
                <a href={`https://${persona.github}`} target="_blank" rel="noopener noreferrer">
                  <span className="k">GitHub</span>
                  <span className="v">{persona.github}</span>
                </a>
              </li>
              <li>
                <Link href="/cv">
                  <span className="k">Currículum</span>
                  <span className="v">Ver el CV completo o descargarlo en PDF</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <div className="cont">
        <p>
          {persona.nombre}, {persona.ciudad}. Datos del CV al {fechaCVTexto}.
        </p>
        <a href="#inicio">Volver arriba</a>
      </div>
    </footer>
  );
}
