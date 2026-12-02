/* eslint-disable react/prop-types -- Article metadata and sections come from the blog modules. */
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronRight, FiClock } from "react-icons/fi";
import SEO from "../SEO";
import PageSchema from "../PageSchema";
import { articlePath, blogCategories, BLOG_PATH } from "./blog";
import useBlogMotion from "./useBlogMotion";

const siteUrl = "https://globaqksa.com";

export default function ArticleLayout({ post, sections, inquiry, children }) {
  const { hash } = useLocation();
  const pageRef = useBlogMotion(post.slug);
  const path = articlePath(post.slug);
  const category = blogCategories[post.categories[0]];
  const author = post.author ?? "GLOBAQ KSA";
  const contents = (
    <ul className="article-content-links">
      {sections.map(([id, label]) => (
        <li key={id}><a href={`#${id}`}>{label}</a></li>
      ))}
    </ul>
  );

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <article className="blog-page blog-article" ref={pageRef}>
      <SEO title={`${post.title} | GLOBAQ`} description={post.description} path={path} />
      <PageSchema
        id="blog-post-schema"
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${siteUrl}${post.image}`,
          mainEntityOfPage: `${siteUrl}${path}`,
          publisher: { "@type": "Organization", name: "GLOBAQ KSA", url: siteUrl },
          articleSection: category,
        }}
      />

      <header className="article-hero">
        <img
          className="article-hero-image"
          src={post.image}
          srcSet={`${post.imageSmall} 768w, ${post.image} 1536w`}
          sizes="100vw"
          alt={post.imageAlt}
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <div className="blog-wrap article-hero-inner">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><FiChevronRight aria-hidden="true" /><Link to={BLOG_PATH}>Blog</Link></li>
              <li><FiChevronRight aria-hidden="true" /><span aria-current="page">{post.breadcrumb ?? post.title}</span></li>
            </ol>
          </nav>
          <div className="article-hero-copy" data-blog-reveal>
            <Link className="blog-tag" to={`${BLOG_PATH}?category=${post.categories[0]}`}>{category}</Link>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <div className="article-byline blog-meta">
              <span className="article-author">By {author}</span>
              <span><FiClock aria-hidden="true" /> {post.readMinutes} min read</span>
            </div>
          </div>
        </div>
      </header>

      <div className="blog-wrap article-wrap">
        <div className="article-mobile-tools">
          <details className="article-mobile-contents">
            <summary>On this page <FiChevronDown aria-hidden="true" /></summary>
            <nav aria-label="On this page">{contents}</nav>
          </details>
          {inquiry && <Link className="blog-text-link" to={inquiry.to}>{inquiry.label}</Link>}
        </div>
        <div className="article-grid">
          <aside className="article-sidebar">
            <nav className="article-contents" aria-labelledby="article-contents-title">
              <h2 id="article-contents-title">On this page</h2>
              {contents}
            </nav>
            {inquiry && (
              <section className="article-inquiry" aria-labelledby="article-inquiry-title" data-blog-reveal>
                <h2 id="article-inquiry-title">{inquiry.heading}</h2>
                <p>{inquiry.description}</p>
                <Link className="blog-button blog-button-primary" to={inquiry.to}>{inquiry.label}</Link>
              </section>
            )}
          </aside>

          <div className="article-body">
            {children}
            <Link className="blog-text-link article-back" to={BLOG_PATH}>Back to all articles</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
