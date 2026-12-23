/* eslint-disable react/prop-types -- The hero receives local page content and navigation links. */
import { Link } from "react-router-dom";
import Breadcrumbs from "../Breadcrumbs";
import "../styles/ServiceLanding.css";

const entrance = "motion-safe:animate-[globaq-service-hero_700ms_ease-out_both]";
const button = "inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-reduce:transition-none";
const primaryButton = `${button} border-orange-700 bg-orange-700 text-white hover:bg-orange-800`;
const secondaryButton = `${button} border-orange-200 bg-white text-orange-800 hover:border-orange-400 hover:bg-orange-50`;

export default function ServiceHero({ title, titleAccent = "in Saudi Arabia", titleAccentClassName = "", tagline, image, primaryAction, secondaryAction, explore, breadcrumbPath, children }) {
  const accentStart = title.endsWith(titleAccent) ? title.length - titleAccent.length : title.length;
  const { mobileSrc, focus = "", ...photo } = image;

  return (
    <header className="overflow-hidden border-b border-orange-100 bg-gradient-to-br from-orange-50 via-white to-gray-50 py-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
        <div>
          <Breadcrumbs path={breadcrumbPath} className={`mb-5 ${entrance}`} />
          <h1 className={`mb-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl ${entrance}`}>
            {title.slice(0, accentStart)}<span className={`text-orange-700 ${titleAccentClassName}`}>{title.slice(accentStart)}</span>
          </h1>
          <h2 className={`mb-5 text-lg font-semibold leading-relaxed ${entrance} motion-safe:[animation-delay:110ms]`}>{tagline}</h2>
          <div className={`${entrance} motion-safe:[animation-delay:210ms]`}>{children}</div>
          <div className={`mt-6 flex flex-wrap gap-3 ${entrance} motion-safe:[animation-delay:300ms]`}>
            <Link to={primaryAction.to} className={primaryButton}>{primaryAction.label}</Link>
            {secondaryAction && <Link to={secondaryAction.to} className={secondaryButton}>{secondaryAction.label}</Link>}
            {explore && <a href={explore.href} className={secondaryButton}>{explore.label}</a>}
          </div>
        </div>
        <figure className={`group relative isolate m-0 ${entrance} motion-safe:[animation-delay:170ms]`}>
          <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[28px] border border-orange-200 sm:-inset-4" />
          <picture className="block">
            {mobileSrc && <source media="(max-width: 639px)" srcSet={mobileSrc} />}
            <img {...photo} className={`aspect-[4/3] w-full rounded-2xl object-cover shadow-xl shadow-orange-950/10 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04] ${focus}`} />
          </picture>
        </figure>
      </div>
    </header>
  );
}
