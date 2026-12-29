const links = [
  { label: "Home", target: "home" },
  { label: "About", target: "about-me" },
  { label: "Real World Projects", target: "real-world-projects" },
  { label: "Education", target: "education" },
  { label: "Contact", target: "contact" },
];

export const Navbar = ({ onNavigate }) => (
  <nav className="desktop-floating-nav fixed left-1/2 top-4 z-40 hidden -translate-x-1/2 md:block">
    <div className="flex items-center gap-2 px-3 py-2">
      <a
        href="#home"
        className="mr-1 shrink-0 px-3 text-lg font-bold text-white"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("home");
        }}
      >
        SL<span className="text-orange-500">J.</span>
      </a>
      <div className="flex items-center gap-1">
        {links.map(({ label, target }) => (
          <a
            className="desktop-nav-link whitespace-nowrap px-3 py-2 text-sm text-gray-300 transition-colors hover:text-cyan-200"
            href={`#${target}`}
            key={target}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(target);
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  </nav>
);
