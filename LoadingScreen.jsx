const skills = {
  Frontend: [ "React", "bootstrap", "TailwindCSS", "Android application", ],
  Backend: ["Node.js", "Python", "supabase", "MongoDB","PHP","laravel"],
};

export const About = () => (
  <section id="about" className="section">
    <h2 className="title">About me</h2>
    <p className="mb-8 max-w-2xl text-[var(--dim)]">
      I build scalable web applications and enjoy creating new solutions.
    </p>
    <div className="grid gap-5 md:grid-cols-2">
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="module">
          <h3>{group}</h3>
          <div className="flex flex-wrap gap-2">
            {list.map((skill) => <span key={skill} className="tag">{skill}</span>)}
          </div>
        </div>
      ))}
      <div className="module">
        <h3>Education</h3>
        <p>B.S. in Computer Engineering, University of Livingstonia (2022–2025)</p>
        <p>Coursework: data structures, web development, electronics, data science.</p>
      </div>
      <div className="module">
        <h3>Work experience</h3>
        <p>No work experience</p>
      </div>
    </div>
  </section>
);
