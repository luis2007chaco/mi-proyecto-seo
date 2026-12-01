import SEO from "../../components/SEO";
import posts from "../../data/posts.json";

export default function Post({ post }) {
  return (
    <>
      <SEO title={`${post.title} | Mi Sitio`} description={post.description} path={`/blog/${post.slug}`} />
      <h1>{post.title}</h1>
      <p>{post.description}</p>
      <small>Publicado: {post.date}</small>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  return { props: { post } };
}