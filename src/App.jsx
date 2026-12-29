import { createElement, useEffect, useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import {
  FeaturedProjects,
  ProjectDetailsPage,
  ProjectsPage,
} from "./components/sections/Projects";
import { Education } from "./components/sections/Education";
import { AboutPage } from "./components/sections/AboutPage";
import "./index.css";
import { Contact } from "./components/sections/Contact";
import { socialLinks } from "./data/socialLinks";

const getRouteFromHash = () => {
  const hash = window.location.hash.slice(1);

  if (hash === "about-me") return { type: "about" };
  if (hash === "real-world-projects") return { type: "projects" };
  if (hash.startsWith("project/")) {
    return { type: "project", projectId: hash.slice("project/".length) };
  }

  return { type: "home" };
};

function App() {
  const [route, setRoute] = useState(getRouteFromHash);
  const [sectionToScroll, setSectionToScroll] = useState("");

  useEffect(() => {
    const handleHistoryNavigation = () => {
      const nextRoute = getRouteFromHash();
      setRoute(nextRoute);
      const hash = window.location.hash.slice(1);
      setSectionToScroll(
        nextRoute.type === "home" &&
          ["home", "about", "projects", "education", "contact"].includes(hash)
          ? hash
          : ""
      );
    };

    window.addEventListener("popstate", handleHistoryNavigation);
    return () => window.removeEventListener("popstate", handleHistoryNavigation);
  }, []);

  useEffect(() => {
    if (route.type !== "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return undefined;
    }

    if (!sectionToScroll) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(sectionToScroll)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      setSectionToScroll("");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [route, sectionToScroll]);

  const navigateToRoute = (routeHash) => {
    window.history.pushState(null, "", `#${routeHash}`);
    setRoute(getRouteFromHash());
    setSectionToScroll("");
  };

  const navigateToSection = (destination) => {
    if (destination === "about-me" || destination === "real-world-projects") {
      navigateToRoute(destination);
      return;
    }

    if (destination.startsWith("project/")) {
      navigateToRoute(destination);
      return;
    }

    window.history.pushState(null, "", `#${destination}`);
    setRoute({ type: "home" });
    setSectionToScroll(destination);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100">
      <Navbar onNavigate={navigateToSection} />
      <MobileMenu onNavigate={navigateToSection} />
      {route.type === "about" ? (
        <AboutPage onNavigate={navigateToSection} />
      ) : route.type === "projects" ? (
        <ProjectsPage onNavigate={navigateToSection} />
      ) : route.type === "project" ? (
        <ProjectDetailsPage
          projectId={route.projectId}
          onNavigate={navigateToSection}
        />
      ) : (
        <>
          <Home />
          <About onLearnMore={() => navigateToRoute("about-me")} />
          <FeaturedProjects onNavigate={navigateToSection} />
          <Education />
          <Contact />
        </>
      )}
      <footer className="site-footer border-t border-white/10 px-5 pb-24 pt-10 sm:px-8 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#home"
            className="text-lg font-semibold text-white"
            onClick={(event) => {
              event.preventDefault();
              navigateToSection("home");
            }}
          >
            SL<span className="text-orange-400">J.</span>
            <span className="mt-1 block text-sm font-normal text-gray-500">
              Design to inspire imagination.
            </span>
          </a>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400">
            <a className="footer-link" href="mailto:samlitepu0072@gmail.com">
              Email
            </a>
            <a className="footer-link" href="tel:+265995380426">
              Call
            </a>
            {socialLinks.map(({ label, href, icon }) => (
              <a
                className="footer-link inline-flex items-center gap-2"
                href={href}
                key={label}
                target="_blank"
                rel="noreferrer"
              >
                {createElement(icon, { "aria-hidden": true })}
                {label}
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            © 2026 Samuel Lutepo. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
