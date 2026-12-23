/* eslint-disable react/prop-types -- Paths and labels are provided by the site's page components. */
import { Link } from "react-router-dom";
import dropdownData from "./data";
import { getNavigationHref, headerLinks } from "./navigation";
import PageSchema from "./PageSchema";

const siteUrl = "https://globaqksa.com";
const home = { label: headerLinks.home.label, to: headerLinks.home.route };
const trails = new Map();
const pathKey = (path) => getNavigationHref(path).replace(/\/+$/, "").toLowerCase();

function addTrail({ title, label = title, standard, route, items = [], subItems = [], sectionOrigin }, parents) {
  const isPage = route && !route.includes("#") && !sectionOrigin;
  const trail = isPage
    ? [...parents, { label: standard ? `${standard} ${label}` : label, to: getNavigationHref(route) }]
    : parents;

  if (isPage) trails.set(pathKey(route), trail);
  for (const child of [...items, ...subItems]) addTrail(child, trail);
}

for (const entry of [...dropdownData, headerLinks.about, headerLinks.contact, headerLinks.blog]) {
  addTrail(entry, [home]);
}

export default function Breadcrumbs({ path, label, parentPath, className = "" }) {
  const parents = (parentPath && trails.get(pathKey(parentPath))) || [home];
  const items = trails.get(pathKey(path)) ?? [...parents, { label, to: path }];

  return (
    <nav aria-label="Breadcrumb" className={`min-w-0 text-sm ${className}`}>
      <PageSchema id="page-schema-breadcrumb" data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map(({ label: name, to }, index) => ({
          "@type": "ListItem", position: index + 1, name, item: siteUrl + to,
        })),
      }} />
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {items.map(({ label: name, to }, index) => (
          <li key={to} className="inline-flex min-w-0 items-baseline gap-2">
            {index > 0 && <span aria-hidden="true" className="shrink-0 font-mono">{'->'}</span>}
            {index === items.length - 1
              ? <span aria-current="page">{name}</span>
              : <Link to={to} className="rounded-sm font-semibold underline decoration-current/35 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
