import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import portrait from "../../assets/sam2.jpeg";

export const AboutPage = ({ onNavigate }) => (
  <main className="about-page min-h-screen px-5 pb-24 pt-28 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <a
        className="page-back-link"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("home");
        }}
      >
        <FiArrowLeft aria-hidden="true" /> Back to portfolio
      </a>

      <section className="about-story-layout">
        <div className="about-portrait-card">
          <img
            src={portrait}
            alt="Samuel Lutepo"
            className="about-portrait"
          />
          <div className="about-portrait-caption">
            <span className="section-eyebrow">Meet the engineer</span>
            <p>Samuel Lutepo</p>
          </div>
        </div>

        <article className="about-story">
          <p className="section-eyebrow">A brief bio</p>
          <h1 className="section-title mt-3">About me</h1>

          <p>
            It all started with curiosity. Growing up in Mzuzu, I
            was fascinated by how things worked. I often found myself 
            asking questions like: How does electricity travel through a wire? 
            Why does a bulb light up? What makes electronic devices function? My 
            curiosity pushed me to observe, experiment and ask questions, eventually
            leading me
            to start exploring and fixing household electronic devices. 
            During my years at St. Peter's Secondary School, this interest 
            continued to grow, turning my childhood curiosity into a passion
            for electronics and technology that would later shape my journey 
            into Computer Engineering.

          </p>
          <p>
            In Form Four, I attempted to build a drone using simple components
            salvaged from a broken remote-controlled car and radio. Although
            it never managed to fly, the experience sparked even more
            questions about electronics, wireless communication and how
            technology works.
          </p>
          <p>
            That curiosity led me to pursue a{" "}
            <strong>
              Bachelor of Science in Computer Engineering at the University of
              Livingstonia, Laws Campus
            </strong>
            . Today, I work across software development, embedded systems,
            electronics and ICT, bringing hardware and software together to
            create practical solutions.
          </p>
          <p>
            One of my notable achievements is developing the{" "}
            <a
              className="about-inline-link"
              href="#project/smart-nsima"
              onClick={(event) => {
                event.preventDefault();
                onNavigate("project/smart-nsima");
              }}
            >
              Smart Nsima Cooking Pot
            </a>
            , my final-year project, which combines embedded systems, IoT,
            electronics and mobile application development to make traditional
            cooking smarter.
          </p>
          <p>
            Beyond technology, I enjoy playing chess on{" "}
            <a
              className="about-inline-link"
              href="https://www.chess.com"
              rel="noreferrer"
              target="_blank"
            >
              Chess.com
            </a>
            , where I challenge myself to think strategically and solve
            problems.
          </p>
          <p className="about-signoff">
            From experimenting with broken electronics to building intelligent
            systems, my journey is driven by curiosity and a passion for
            innovation.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              className="button-primary"
              onClick={() => onNavigate("contact")}
              type="button"
            >
              Let&apos;s connect <FiArrowUpRight aria-hidden="true" />
            </button>
            <button
              className="button-secondary"
              onClick={() => onNavigate("real-world-projects")}
              type="button"
            >
              Explore my projects <FiArrowUpRight aria-hidden="true" />
            </button>
          </div>
          <p className="mt-6 text-gray-400">
            Let&apos;s connect and build something inspiring.
          </p>
        </article>
      </section>
    </div>
  </main>
);
