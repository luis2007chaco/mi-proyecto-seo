import Link from "next/link";
import SEO from "../../components/SEO";
import posts from "../../data/posts.json";

export default function Blog() {
  return (
    <>
      <SEO
        title="Blog de SEO y Next.js | Artículos y guías prácticas"
        description="Artículos sobre SEO, rendimiento e imágenes optimizadas en Next.js."
        path="/blog"
      />
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <Link href="/">Volver al inicio</Link>
    </>
  );
}