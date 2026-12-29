import { RevealOnScroll } from "../RevealOnScroll";

const education = [
  {
    credential: "BSc Computer Engineering",
    institution: "University of Livingstonia",
    detail: "Bachelor of Science · 2022–2025",
  },
  {
    credential: "Malawi School Certificate of Education",
    institution: "St. Peter's Secondary School",
    detail: "MANEB · 2018–2021",
  },
];

export const Education = () => (
  <section
    id="education"
    className="home-section relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28"
  >
    <div className="mx-auto max-w-6xl">
      <RevealOnScroll>
        <p className="section-eyebrow">Learning that shaped me</p>
        <h2 className="section-title mb-10 mt-3">Education</h2>
      </RevealOnScroll>
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => (
          <RevealOnScroll key={item.credential}>
            <article className="info-card relative flex h-full gap-5 overflow-hidden p-6 sm:p-8">
              <span className="font-mono text-sm text-orange-300">0{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {item.credential}
                </h3>
                <p className="mt-2 text-gray-300">{item.institution}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/60">
                  {item.detail}
                </p>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);
