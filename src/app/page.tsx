import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrabajoTrayectoria } from "@/components/TrabajoTrayectoria";
import { Contacto, Credenciales, Pie, QueHago } from "@/components/Secciones";

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <QueHago />
        <TrabajoTrayectoria />
        <Credenciales />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}
