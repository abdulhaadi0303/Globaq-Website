import { Link, useParams } from "react-router-dom";
import SEO from "../SEO";
import AuditChecklist from "./AuditChecklist";
import posts from "./posts.json";
import { BLOG_PATH } from "./blog";
import "./blog.css";

const articles = {
  "management-system-audit-checklist": AuditChecklist,
};

export default function BlogArticle() {
  const { slug } = useParams();
  const post = posts.find((entry) => entry.slug === slug);
  const Article = post && articles[post.slug];

  if (Article) return <Article post={post} />;

  return (
    <div className="blog-page blog-wrap blog-not-found">
      <SEO
        title="Article not found | GLOBAQ"
        description="Browse the GLOBAQ blog for audit, ISO and quality insights."
        path={BLOG_PATH}
        noindex
      />
      <h1>Article not found</h1>
      <Link className="blog-button blog-button-primary" to={BLOG_PATH}>Back to the blog</Link>
    </div>
  );
}
