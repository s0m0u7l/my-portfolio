import { FiFolder, FiHome, FiMail, FiUser } from "react-icons/fi";

const tabs = [
  { label: "Home", href: "#home", icon: FiHome },
  { label: "About", href: "#about-me", icon: FiUser },
  { label: "Projects", href: "#real-world-projects", icon: FiFolder },
  { label: "Contact", href: "#contact", icon: FiMail },
];

export const MobileMenu = ({ onNavigate }) => {
  const handleNavigation = (event, sectionId) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <div
      className="mobile-tab-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0c1012]/95 px-2 pt-2 backdrop-blur-xl md:hidden"
    >
      <nav
        aria-label="Mobile navigation"
        className="mx-auto flex max-w-lg items-center justify-around pb-[env(safe-area-inset-bottom)]"
      >
        {tabs.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            onClick={(event) => handleNavigation(event, href.slice(1))}
            className="mobile-tab flex min-w-[4.25rem] flex-col items-center gap-1 rounded-xl px-3 py-2 text-[0.68rem] font-medium text-gray-400 transition hover:bg-white/5 hover:text-cyan-200"
          >
            <Icon aria-hidden="true" className="text-lg" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};
