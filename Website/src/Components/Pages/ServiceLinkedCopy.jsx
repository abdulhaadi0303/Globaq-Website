/* eslint-disable react/prop-types -- Links and text come from local service copy. */
import { Link } from "react-router-dom";

export default function ServiceLinkedCopy({ text, links, className }) {
  let cursor = 0;
  const parts = links.flatMap(({ label, to, onClick }) => {
    const index = text.indexOf(label, cursor);
    if (index < 0) return [];

    const before = text.slice(cursor, index);
    cursor = index + label.length;
    const link = to.startsWith("/")
      ? <Link key={label} to={to} className={className}>{label}</Link>
      : <a key={label} href={to} onClick={onClick} className={className}>{label}</a>;
    return [before, link];
  });

  return <>{parts}{text.slice(cursor)}</>;
}
