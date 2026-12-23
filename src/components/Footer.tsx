export default function Footer() {
  return (
    <footer className="bg-[#06080B] border-t border-white/[0.08] py-12">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px] text-[#94A3B8]">
        <div>
          <span className="font-display font-semibold tracking-[0.12em] text-[#F4F6F9]">
            SOLARIS-ARCH
          </span>
          <span className="mx-2 text-white/25" aria-hidden="true">·</span>
          <span>Living Glass Habitats</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6"
        >
          <a href="#daylight" className="hover:text-white transition-colors">
            Daylight
          </a>
          <a href="#layers" className="hover:text-white transition-colors">
            Layers
          </a>
          <a href="#configure" className="hover:text-white transition-colors">
            Configure
          </a>
          <a href="#studio" className="hover:text-white transition-colors">
            Studio
          </a>
        </nav>

        <p>© 2028 SOLARIS-ARCH Studio</p>
      </div>
    </footer>
  );
}
