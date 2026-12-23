/* eslint-disable react/prop-types -- Section props come from local page content. */
export default function ServiceSection({ id, title, background = "bg-white", children }) {
  return (
    <section id={id} className={`scroll-mt-[calc(var(--site-header-height,80px)+1rem)] py-14 lg:py-20 ${background}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 max-w-4xl" data-reveal>
          <span aria-hidden="true" className="mb-5 block h-1 w-14 rounded-full bg-orange-500" />
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 lg:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
