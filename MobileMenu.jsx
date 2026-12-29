import sam from "../../assets/sam.jpg";

export const Home = () => (
  <section id="home" className="section min-h-screen grid gap-12 content-center items-center md:grid-cols-[1.4fr_1fr]">
    <div>
      <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6">Hi, I’m Samuel Lutepo</h1>
      <p className="max-w-xl mb-4 text-lg text-[var(--dim)]">
        I’m a full-stack developer who builds for web and mobile, and I’m always ready to learn something new.
      </p>
      <p className="max-w-xl mb-8 text-[var(--dim)]">
        I also work with microcontrollers like Arduino on practical electronics projects. Away from code,
        you’ll find me playing chess or video games.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href="#projects" className="btn">View projects</a>
        <a href="#contact" className="btn btn-line">Contact me</a>
      </div>
    </div>
    <div className="chip">
      <img src={sam} alt="Samuel Lutepo" />
    </div>
  </section>
);
