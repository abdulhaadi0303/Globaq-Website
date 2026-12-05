/* eslint-disable react/prop-types -- Article metadata and sections come from the blog modules. */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiCheckCircle, FiChevronDown, FiChevronRight, FiClock } from "react-icons/fi";
import SEO from "../SEO";
import PageSchema from "../PageSchema";
import BlogContactBand from "./BlogContactBand";
import { articlePath, blogCategories, BLOG_PATH } from "./blog";
import useBlogMotion from "./useBlogMotion";

const siteUrl = "https://globaqksa.com";

export default function ArticleLayout({ post, sections, inquiry, supportingImages = [], children }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.[0]);
  const pageRef = useBlogMotion(post.slug);
  const path = articlePath(post.slug);
  const category = blogCategories[post.categories[0]];
  const author = post.author ?? "GLOBAQ KSA";
  const contents = (
    <ul className="article-content-links">
      {sections.map(([id, label]) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={(event) => {
              const menu = event.currentTarget.closest("details");
              if (!menu || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

              event.preventDefault();
              menu.open = false;
              if (window.location.hash === event.currentTarget.hash) {
                document.getElementById(id)?.scrollIntoView();
              } else {
                window.location.hash = id;
              }
            }}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;
    const frame = requestAnimationFrame(() => section.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [path]);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return;

    let frame = 0;
    function updateActiveSection() {
      frame = 0;
      const headerOffset = Number.parseFloat(getComputedStyle(targets[0]).scrollMarginTop) || 0;
      const current = targets.findLast((target) => target.getBoundingClientRect().top <= headerOffset + 16);
      setActiveSection((current ?? targets[0]).id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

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
          image: [post.image, ...supportingImages].map((src) => new URL(src, siteUrl).href),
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
          <div className="blog-hero-top">
            <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link to="/">Home</Link></li>
                <li><FiChevronRight aria-hidden="true" /><Link to={BLOG_PATH}>Blog</Link></li>
                <li><FiChevronRight aria-hidden="true" /><span aria-current="page">{post.breadcrumb ?? post.title}</span></li>
              </ol>
            </nav>
            <img className="blog-hero-logo" src="/Logo.webp" alt="GLOBAQ" width="1600" height="398" />
          </div>
          <div className="article-hero-copy" data-blog-reveal>
            <Link className="blog-tag" to={`${BLOG_PATH}?category=${post.categories[0]}`}>{category}</Link>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <div className="article-byline blog-meta">
              <span className="article-author">By {author}</span>
              <span><FiClock aria-hidden="true" /> {post.readMinutes} min read</span>
              {post.proofread && <span><FiCheckCircle aria-hidden="true" /> Proofread</span>}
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
              <section className="article-inquiry" aria-labelledby="article-inquiry-title">
                <BlogContactBand headingId="article-inquiry-title" heading={inquiry.heading} description={inquiry.description}>
                  <Link className="blog-button blog-button-primary" to={inquiry.to}>{inquiry.label}</Link>
                </BlogContactBand>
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
