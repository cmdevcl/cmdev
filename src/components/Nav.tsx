import Link from "next/link";
import { persona } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav({ pagina = "inicio" }: { pagina?: "inicio" | "cv" }) {
  return (
    <header className="nav" id="inicio">
      <div className="cont nav-in">
        <Link className="marca" href="/">
          {persona.nombreCorto}
        </Link>
        <nav aria-label="Principal">
          <ul>
            <li>
              <Link href="/#trabajo">Trabajo</Link>
            </li>
            <li>
              <Link href="/#trayectoria">Trayectoria</Link>
            </li>
            <li>
              <Link href="/#contacto">Contacto</Link>
            </li>
            <li>
              <Link href="/cv" aria-current={pagina === "cv" ? "page" : undefined}>
                CV
              </Link>
            </li>
          </ul>
        </nav>
        <ThemeToggle />
      </div>
      <div className="progreso" aria-hidden="true" />
    </header>
  );
}
