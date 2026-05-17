const features = [
  {
    title: "Fast performance",
    description: "Next.js handles rendering and bundling so your site loads quickly across devices.",
  },
  {
    title: "Fully responsive",
    description: "Tailwind CSS makes it easy to build layouts that look great on mobile, tablet, and desktop.",
  },
  {
    title: "Clean interface",
    description: "A polished design system ready for customization and consistent branding.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 py-20 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Why choose us
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Everything your website needs to launch successfully.
          </h2>
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
            Use a simple, modern page structure with flexible sections that adapt to your content and branding.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}