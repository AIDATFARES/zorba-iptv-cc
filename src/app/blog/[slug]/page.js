import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { PostCard, formatDate } from '@/components/Sections';
import { Breadcrumbs, JsonLd, Notice, RichText } from '@/components/ui';
import { getPost, posts } from '@/data/blog';
import { buildMetadata } from '@/lib/seo';
import { articleLd, breadcrumbLd, graph } from '@/lib/jsonld';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle,
    description: post.metaDescription || post.description,
    path: `/blog/${post.slug}/`,
    image: post.image,
    imageAlt: post.imageAlt,
    type: 'article',
    publishedTime: post.date,
  });
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'h3':
      return <h3>{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const L = block.type;
      return (
        <L>
          {block.items.map((it) => (
            <li key={it}><RichText text={it} /></li>
          ))}
        </L>
      );
    }
    case 'img':
      return (
        <figure className="article-figure">
          <Image src={block.src} alt={block.alt} width={1200} height={800} sizes="(max-width: 800px) 100vw, 760px" />
          <figcaption>{block.alt}</figcaption>
        </figure>
      );
    case 'callout':
      return (
        <div className="callout">
          <Notice variant="info"><RichText text={block.text} /></Notice>
        </div>
      );
    case 'cta':
      return (
        <div className="cta-band" style={{ margin: '40px 0', padding: 32 }}>
          <p style={{ color: 'var(--text)', fontWeight: 600, fontSize: '1.1rem', marginBottom: 18 }}>{block.text}</p>
          <Link href={block.href} className="btn btn--primary">
            {block.label} <Icon name="arrow" />
          </Link>
        </div>
      );
    default:
      return <p><RichText text={block.text} /></p>;
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}/`;
  const crumbs = [
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path },
  ];
  const related = [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3);

  return (
    <>
      <JsonLd data={graph(articleLd(post), breadcrumbLd(crumbs))} />
      <article>
        <header className="page-hero">
          <div className="container" style={{ maxWidth: 900 }}>
            <Breadcrumbs items={crumbs} />
            <div className="post-meta">
              <Link href={`/blog/?category=${post.category.toLowerCase()}`} className="tag">{post.category}</Link>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </div>
            <h1>{post.title}</h1>
            <p className="lead">{post.description}</p>
          </div>
        </header>
        <div className="section" style={{ paddingTop: 48 }}>
          <div className="container" style={{ maxWidth: 900 }}>
            <Image src={post.image} alt={post.imageAlt} width={1200} height={800} className="post-hero-img" priority sizes="(max-width: 900px) 100vw, 860px" />
            <div className="prose" style={{ marginInline: 'auto' }}>
              {post.body.map((b, i) => (
                <Block key={i} block={b} />
              ))}
              <p className="muted" style={{ fontSize: '0.9rem' }}>
                By the <Link href="/">Zorba IPTV</Link> team. A question about this article? <Link href="/contact/">Write to us</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title">More to read</h2>
          <div className="post-grid">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
