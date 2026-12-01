import Link from "next/link";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <>
      <SEO
        title="Mi Sitio Optimizado | Aprende SEO y rendimiento en Next.js"
        description="Aprende sobre optimización SEO y rendimiento en Next.js con guías prácticas."
        path="/"
      />
      <h1>Bienvenido a mi página optimizada</h1>
      <p>Aprende cómo mejorar el rendimiento y SEO en Next.js.</p>
      <nav>
        <Link href="/blog">Blog</Link> | <Link href="/contacto">Contacto</Link>
      </nav>
    </>
  );
}