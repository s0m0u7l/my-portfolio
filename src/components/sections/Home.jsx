import { FaCode, FaMicrochip } from "react-icons/fa";
import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => (
  <section
    id="home"
    className="home-hero circuit-surface relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-20 sm:px-8 md:pt-28"
  >
    <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
      <RevealOnScroll>
        <div className="max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold leading-[1.08] sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-orange-400 to-cyan-300 bg-clip-text text-transparent">
              Samuel Lutepo
            </span>
          </h1>
          <p className="mb-4 text-lg font-medium text-cyan-200 sm:text-xl">
            A Software Developer, Embedded Systems Engineer &amp; ICT
            Professional.
          </p>
          
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="button-primary" href="#projects">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button-secondary"
              href={`${import.meta.env.BASE_URL}samlutepocv.pdf`}
              download="Samuel-Lutepo-CV.pdf"
            >
              Download my CV
            </a>
            <a className="button-secondary" href="#contact">
              Let&apos;s talk
            </a>
          </div>
         
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="hero-art-wrap mx-auto flex w-full max-w-sm justify-center md:justify-end">
          <div
            className="hero-art circuit-surface relative grid aspect-square w-full place-items-center overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-[#0d171a]/80 shadow-[0_0_80px_rgba(34,211,238,0.08)]"
            aria-label="Animated software and engineering icon"
            role="img"
          >
            <span className="hero-orbit hero-orbit-one" />
            <span className="hero-orbit hero-orbit-two" />
            <span className="hero-icon hero-icon-code" aria-hidden="true">
              <FaCode />
            </span>
            <span className="hero-icon hero-icon-chip" aria-hidden="true">
              <FaMicrochip />
            </span>
          </div>
        </div>
      </RevealOnScroll>
    </div>
    <a
      href="#about"
      className="hero-scroll absolute bottom-7 left-1/2 z-10 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.24em] text-gray-500 transition hover:text-orange-300"
    >
      Scroll to explore <span aria-hidden="true">↓</span>
    </a>
  </section>
);
