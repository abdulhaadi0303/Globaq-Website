import { matchPath } from "react-router-dom";
import { BLOG_PATH } from "./Blog/blog";

export const headerLinks = {
  home: { label: "Home", route: "/" },
  about: { label: "About Us", route: "/AboutUs" },
  blog: { label: "Blog", route: BLOG_PATH },
  contact: { label: "Contact Us", route: "/ContactUs", activeRoutes: ["/ThanksPage"] },
};

export function getNavigationHref(route) {
  return `/${route.replace(/^\/+/, "")}`;
}

function matchesRoute(pathname, route, end = false) {
  if (!route) return false;
  const path = getNavigationHref(route.replace(/\/+$/, ""));
  return matchPath({ path, end: end || path === "/" }, pathname) !== null;
}

export function getNavigationCurrent(pathname, { route, activeRoutes = [], items = [], subItems = [], trackCurrent = true }) {
  if (!trackCurrent) return;
  if (matchesRoute(pathname, route, true)) return "page";

  if (
    matchesRoute(pathname, route) ||
    activeRoutes.some((activeRoute) => matchesRoute(pathname, activeRoute)) ||
    items.some((item) => getNavigationCurrent(pathname, item)) ||
    subItems.some((item) => getNavigationCurrent(pathname, item))
  ) {
    return "location";
  }
}
