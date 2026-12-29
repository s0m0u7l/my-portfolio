import { createElement, useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiGithub,
  FiGlobe,
} from "react-icons/fi";
import { RevealOnScroll } from "../RevealOnScroll";
import { getProjectById, projects } from "../../data/projects";

const ProjectArtwork = ({
  project,
  className = "",
  imageIndex = 0,
  loading = "lazy",
}) => {
  const image = project.images[imageIndex];

  return (
    <div className={`project-artwork ${className}`}>
      {image ? (
        <img
          alt={image.alt || `${project.title} project`}
          className="h-full w-full object-cover"
          loading={loading}
          src={image.src}
        />
      ) : (
        <div className="project-placeholder">
          <FiCode aria-hidden="true" />
          <span>{project.category}</span>
          <strong>{project.title}</strong>
        </div>
      )}
      {image?.caption && (
        <span className="project-image-caption">{image.caption}</span>
      )}
    </div>
  );
};

const ProjectGallery = ({ project }) => {
  const images = project.images;
  const hasMultipleImages = images.length > 1;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!hasMultipleImages || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [hasMultipleImages, images.length, prefersReducedMotion]);

  if (!hasMultipleImages) {
    return (
      <ProjectArtwork
        className="project-detail-art"
        loading="eager"
        project={project}
      />
    );
  }

  return (
    <div className="project-gallery">
      <div
        aria-label={`${project.title} photo gallery`}
        aria-roledescription="carousel"
        className="project-gallery-viewport"
        role="region"
      >
        <div
          className="project-gallery-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div
              aria-hidden={activeIndex !== index}
              aria-label={`Photo ${index + 1} of ${images.length}: ${image.caption || project.title}`}
              className="project-gallery-slide"
              key={image.src}
              role="group"
            >
              <ProjectArtwork
                className="project-detail-art"
                imageIndex={index}
                loading="eager"
                project={project}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="project-gallery-controls">
        <button
          aria-label="Previous photo"
          className="project-gallery-control"
          onClick={() =>
            setActiveIndex((index) => (index - 1 + images.length) % images.length)
          }
          type="button"
        >
          <FiChevronLeft aria-hidden="true" />
        </button>
        <div
          aria-label="Choose a project photo"
          className="project-gallery-dots"
          role="group"
        >
          {images.map((image, index) => (
            <button
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`project-gallery-dot ${
                activeIndex === index ? "is-active" : ""
              }`}
              key={image.src}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next photo"
          className="project-gallery-control"
          onClick={() => setActiveIndex((index) => (index + 1) % images.length)}
          type="button"
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, featured = false, onNavigate }) => (
  <RevealOnScroll>
    <article
      className={`project-card group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d1214] ${
        featured ? "project-card-featured" : ""
      }`}
    >
      <ProjectArtwork project={project} className="project-card-art" />
      <div className="flex flex-1 flex-col items-start gap-5 p-6 sm:p-7">
        <div>
          <p className="section-eyebrow">{project.category}</p>
          <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-gray-400">
            {project.summary}
          </p>
        </div>
        <a
          aria-label={`View details for ${project.title}`}
          className="button-secondary project-details-button mt-auto"
          href={`#project/${project.id}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(`project/${project.id}`);
          }}
        >
          View project details <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  </RevealOnScroll>
);

export const FeaturedProjects = ({ onNavigate }) => (
  <section
    id="projects"
    className="home-section relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28"
  >
    <div className="mx-auto max-w-6xl">
      <RevealOnScroll>
        <div className="mb-10">
          <p className="section-eyebrow">Engineering for everyday life</p>
          <h2 className="section-title mt-3">Featured projects</h2>
        </div>
      </RevealOnScroll>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured
            onNavigate={onNavigate}
          />
        ))}
      </div>
      <div className="mt-9 text-center">
        <a
          className="button-secondary"
          href="#real-world-projects"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("real-world-projects");
          }}
        >
          View all projects <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export const ProjectsPage = ({ onNavigate }) => (
  <main className="projects-page min-h-screen px-5 pb-24 pt-28 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <RevealOnScroll>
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
        <header className="projects-page-header">
          <p className="section-eyebrow">Selected work &amp; experiments</p>
          <h1 className="section-title mt-4">Real World Projects</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">
            A collection of software and engineering projects built around
            practical ideas and everyday challenges.
          </p>
        </header>
      </RevealOnScroll>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  </main>
);

const ProjectLinks = ({ links, projectId }) => (
  <div className="mt-8 grid min-w-0 gap-3">
    {[
      { key: "github", label: "GitHub repository", icon: FiGithub },
      { key: "live", label: "Live view", icon: FiGlobe },
    ].map(({ key, label, icon }) => {
      const isPlaceholder = !links[key];

      return (
        <a
          className="project-resource-link"
          href={links[key] || `#project/${projectId}`}
          key={key}
          aria-label={isPlaceholder ? `${label} placeholder link` : label}
          onClick={isPlaceholder ? (event) => event.preventDefault() : undefined}
          rel={isPlaceholder ? undefined : "noreferrer"}
          target={isPlaceholder ? undefined : "_blank"}
          title={
            isPlaceholder
              ? `Replace with the ${label.toLowerCase()} URL in project data`
              : undefined
          }
        >
          {createElement(icon, { "aria-hidden": true })}
          <span className="project-resource-label">{label}</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      );
    })}
  </div>
);

export const ProjectDetailsPage = ({ projectId, onNavigate }) => {
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <main className="mx-auto min-h-screen max-w-6xl px-5 pb-24 pt-28 sm:px-8">
        <a
          className="page-back-link"
          href="#real-world-projects"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("real-world-projects");
          }}
        >
          <FiArrowLeft aria-hidden="true" /> Back to Real World Projects
        </a>
        <h1 className="section-title mt-10">Project not found</h1>
      </main>
    );
  }

  return (
    <main className="project-detail-page min-h-screen px-5 pb-24 pt-28 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <a
            className="page-back-link"
            href="#real-world-projects"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("real-world-projects");
            }}
          >
            <FiArrowLeft aria-hidden="true" /> Back to Real World Projects
          </a>
          <header className="project-detail-heading">
            <p className="section-eyebrow">{project.category}</p>
            <h1 className="section-title mt-3">{project.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-400">
              {project.summary}
            </p>
          </header>
        </RevealOnScroll>

        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="grid gap-5">
            <RevealOnScroll>
              <article className="project-detail-photo-card">
                <ProjectGallery key={project.id} project={project} />
              </article>
            </RevealOnScroll>
            <RevealOnScroll>
              <article className="project-description-card">
                <p className="section-eyebrow">About this project</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  The idea and the work
                </h2>
                <p className="mt-4 leading-relaxed text-gray-300">
                  {project.overview}
                </p>
              </article>
            </RevealOnScroll>
          </div>

          <RevealOnScroll>
            <aside className="project-technology-card min-w-0">
              <p className="section-eyebrow">Built with</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Technology &amp; links
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li className="skill-chip" key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
              <ProjectLinks links={project.links} projectId={project.id} />
              <p className="mt-7 border-t border-white/10 pt-5 text-sm leading-relaxed text-gray-400">
                My role: <span className="text-gray-200">{project.role}</span>
              </p>
            </aside>
          </RevealOnScroll>
        </div>

        <RevealOnScroll>
          <section className="project-contact-cta mt-8">
            <div>
              <p className="section-eyebrow">Have something in mind?</p>
              <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Let&apos;s build your next idea.
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-gray-400">
                Have a project or want to know more about this work? I&apos;d be
                glad to hear from you.
              </p>
            </div>
            <a
              className="button-primary shrink-0"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigate("contact");
              }}
            >
              Let&apos;s connect <FiArrowUpRight aria-hidden="true" />
            </a>
          </section>
        </RevealOnScroll>
      </div>
    </main>
  );
};
