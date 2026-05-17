export default function NavbarComponent() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-semibold text-slate-950 dark:text-white">
          MyWebsite
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <a href="#home" className="transition hover:text-slate-950 dark:hover:text-white">
            Home
          </a>
          <a href="#features" className="transition hover:text-slate-950 dark:hover:text-white">
            Features
          </a>
          <a href="#about" className="transition hover:text-slate-950 dark:hover:text-white">
            About
          </a>
          <a href="#contact" className="transition hover:text-slate-950 dark:hover:text-white">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Get started

          
        </a>
      </div>
    </header>
  );
}