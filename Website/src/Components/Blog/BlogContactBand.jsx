/* eslint-disable react/prop-types -- Blog pages supply the banner copy and actions. */
import { Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";

export default function BlogContactBand({ headingId, heading, description, children }) {
  return (
    <div className="blog-contact-band" data-blog-reveal>
      <div className="blog-contact-copy">
        <h2 id={headingId}>{heading}</h2>
        <p>{description}</p>
        <Link className="blog-trust-link" to="/#clients">
          <FiShield aria-hidden="true" />
          Trusted by industrial clients
        </Link>
      </div>
      <div className="blog-contact-actions">{children}</div>
    </div>
  );
}
