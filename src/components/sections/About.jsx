import { RevealOnScroll } from "../RevealOnScroll";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    skills: [
      "HTML5 & CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Flutter & Dart",
      "Responsive web design",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "REST API development",
      "MongoDB",
      "Firebase & Realtime Database",
      "Database design & management",
      "Authentication & user management",
    ],
  },
  {
    number: "03",
    title: "Embedded Systems & IoT",
    skills: [
      "C/C++ embedded programming",
      "Microcontroller programming",
      "Wireless communication",
      "Hardware-software integration",
    ],
  },
  {
    number: "04",
    title: "Electronics & Hardware",
    skills: [
      "Electronic circuit design",
      "PCB design with KiCad",
      "Electronic prototyping",
      "Component testing & troubleshooting",
      "Electronic system integration",
    ],
  },
  {
    number: "05",
    title: "ICT & Computer Systems",
    skills: [
      "Computer hardware & software troubleshooting",
      "Computer networking",
      "LAN configuration",
      "Ethernet troubleshooting",
      "OS installation & configuration",
      "Network diagnostics",
      "Data management & entry",
      "Technical support",
    ],
  },
];

const experience = [
  {
    organization: "Longhaul Education Solution",
    role: "Website Designer & Developer",
    description:
      "Designed and developed websites with WordPress.",
  },
  {
    organization: "NRB",
    role: "ICT Support",
    description:
      "Provided ICT support, troubleshooting, and technical assistance.",
  },
];

export const About = ({ onLearnMore }) => (
  <>
    <section
      id="about"
      className="home-section relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32"
    >
      <RevealOnScroll>
        <div className="about-banner mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-12 lg:p-16">
          <p className="section-eyebrow">A little about me</p>
          <div className="mt-5 grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="section-title max-w-3xl">
                Curious by nature. <span>Driven to build.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
                I&apos;m a computer engineer who enjoys bringing software and
                hardware together to solve real-world problems. Follow my
                journey from early experiments to the projects I build today.
              </p>
            </div>
            <button
              className="button-primary whitespace-nowrap"
              onClick={onLearnMore}
            >
              Learn more about me <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="about-glow" aria-hidden="true" />
        </div>
      </RevealOnScroll>
    </section>

    <section
      id="skills"
      className="home-section relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <RevealOnScroll>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-eyebrow">What I work with</p>
              <h2 className="section-title mt-3">Skills &amp; tools</h2>
            </div>
            <p className="max-w-md text-gray-400">
              A practical mix of software, electronics, and systems thinking.
            </p>
          </div>
        </RevealOnScroll>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <RevealOnScroll key={group.number}>
              <article className="info-card h-full p-6 sm:p-7">
                <span className="font-mono text-sm text-orange-300">
                  {group.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li className="skill-chip" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
              </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>

    <section
      id="experience"
      className="home-section relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <RevealOnScroll>
          <p className="section-eyebrow">Where I&apos;ve contributed</p>
          <h2 className="section-title mb-10 mt-3">Work experience</h2>
        </RevealOnScroll>
        <div className="grid gap-5 md:grid-cols-2">
          {experience.map((item, index) => (
            <RevealOnScroll key={item.organization}>
              <article className="info-card group flex h-full gap-5 p-6 sm:p-8">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(251,146,60,0.7)]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200/70">
                    Experience 0{index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                    {item.organization}
                  </h3>
                  <p className="mt-2 font-medium text-orange-200">{item.role}</p>
                  <p className="mt-3 leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  </>
);
