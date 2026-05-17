export default function FooterComponent() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white py-12 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Get in touch</p>
          <h2 className="text-2xl font-semibold">Ready to start your project?</h2>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
            Reach out and let’s build a polished website that supports your goals.
          </p>
        </div>

        <div className="space-y-3 text-sm sm:text-right">
          <p className="font-semibold text-slate-950 dark:text-white">Email</p>
          <a href="mailto:hello@example.com" className="block text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
            hello@example.com
          </a>
          <p className="font-semibold text-slate-950 dark:text-white">Location</p>
          <p className="text-slate-600 dark:text-slate-400">Worldwide remote team</p>
        </div>
      </div>
    </footer>
  );
}