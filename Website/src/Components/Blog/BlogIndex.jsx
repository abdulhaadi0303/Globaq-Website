import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiChevronDown, FiChevronRight, FiClock, FiSearch } from "react-icons/fi";
import SEO from "../SEO";
import BlogContactBand from "./BlogContactBand";
import posts from "./posts.json";
import { articlePath, blogCategories, BLOG_PATH } from "./blog";
import useBlogMotion from "./useBlogMotion";
import "./blog.css";

const categories = [["all", "All categories"], ...Object.entries(blogCategories)];

export default function BlogIndex() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const resultsHeading = useRef(null);
  const requestedCategory = searchParams.get("category");
  const category = Object.hasOwn(blogCategories, requestedCategory) ? requestedCategory : "all";
  const search = query.trim().toLowerCase();
  const pageRef = useBlogMotion(`${category}:${search}`, { rootMargin: "0px" });

  const articles = posts.filter((post) => {
    const matchesCategory = category === "all" || post.categories.includes(category);
    const searchableText = [post.title, post.description, ...post.categories.map((key) => blogCategories[key])];
    return matchesCategory && searchableText.join(" ").toLowerCase().includes(search);
  });

  function selectCategory(nextCategory) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (nextCategory === "all") next.delete("category");
      else next.set("category", nextCategory);
      return next;
    });
  }

  function showResults(event) {
    event.preventDefault();
    resultsHeading.current.focus({ preventScroll: true });
    resultsHeading.current.scrollIntoView({ block: "start" });
  }

  return (
    <div className="blog-page blog-landing" ref={pageRef}>
      <SEO
        title="GLOBAQ Blog | Audit, ISO & Quality Insights"
        description="Explore GLOBAQ guides and checklists on management system audits, ISO standards, quality and safety for teams in Saudi Arabia."
        path={BLOG_PATH}
      />

      <div className="blog-index-intro">
        <header className="blog-masthead">
          <img
            className="blog-masthead-image"
            src="/blog-media/audit-desk.webp"
            alt=""
            width="1152"
            height="768"
            fetchPriority="high"
          />
          <div className="blog-wrap blog-masthead-inner">
            <div className="blog-hero-top">
              <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
                <ol>
                  <li><Link to="/">Home</Link></li>
                  <li><FiChevronRight aria-hidden="true" /><span aria-current="page">Blog</span></li>
                </ol>
              </nav>
              <img className="blog-hero-logo" src="/Logo.webp" alt="GLOBAQ" width="1600" height="398" />
            </div>
            <div className="blog-masthead-copy">
              <h1>Audit, ISO &amp; Quality Insights</h1>
              <p>Guides and checklists for teams in Saudi Arabia preparing for audits and improving quality and safety.</p>
            </div>
          </div>
        </header>

        <form className="blog-wrap blog-toolbar" role="search" aria-label="Find articles" onSubmit={showResults}>
          <label className="blog-search">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              placeholder="Search articles"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="blog-category-picker">
            <span className="sr-only">Filter by category</span>
            <select value={category} onChange={(event) => selectCategory(event.target.value)}>
              {categories.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
            <FiChevronDown aria-hidden="true" />
          </label>
          <button className="blog-button blog-button-primary" type="submit">Search</button>
        </form>

        <div className="blog-wrap blog-index-heading">
          <h2 id="articles-title" ref={resultsHeading} tabIndex={-1}>{search ? "Search results" : "Articles"}</h2>
          <p className="blog-result-count" role="status">
            {articles.length} {articles.length === 1 ? "article" : "articles"}
          </p>
        </div>
      </div>

      <section id="articles" className="blog-wrap blog-index" aria-labelledby="articles-title">
        {articles.length ? (
          <ul className="blog-cards">
            {articles.map((post) => (
              <li key={post.slug} data-blog-reveal="card">
                <Link className="blog-card" to={articlePath(post.slug)}>
                  <img src={post.imageSmall} alt="" width="768" height="512" loading="lazy" />
                  <div className="blog-card-copy">
                    <div className="blog-meta">
                      <span className="blog-tag">{blogCategories[post.categories[0]]}</span>
                      <span><FiClock aria-hidden="true" /> {post.readMinutes} min read</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="blog-card-action">Read article</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="blog-empty">
            <h3>{search ? "No articles match your search" : "No articles in this category yet"}</h3>
            <button className="blog-text-link" type="button" onClick={() => {
              setQuery("");
              setSearchParams({});
            }}>
              Clear filters
            </button>
          </div>
        )}

        <aside className="blog-index-contact" aria-labelledby="blog-contact-title">
          <BlogContactBand
            headingId="blog-contact-title"
            heading="Get help with audits and ISO training"
            description="Tell us which management system you work with and whether you need an audit, auditor training, or implementation support."
          >
            <Link className="blog-button blog-button-primary" to="/ContactUs">Contact GLOBAQ</Link>
          </BlogContactBand>
        </aside>
      </section>
    </div>
  );
}
