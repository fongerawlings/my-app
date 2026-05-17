export default function HeroComponent() {
  return (
    <section id="home" className="bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-20 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-slate-200">
            Launch your next project
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Build a modern website with fast performance and clean design.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Professional landing pages, product showcases, and content-driven sites built with Next.js, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              See features
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Contact us
            </a>
          </div>
        </div>
        <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/10 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Fast setup</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Ready-to-use design</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              A clean pattern for website pages that works great as a starting point for your brand.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Built for growth</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Scale with confidence</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Use modern React patterns and Tailwind layout to keep your pages responsive and accessible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}