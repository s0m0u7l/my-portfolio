import { createElement, useState } from "react";
import { FiArrowUpRight, FiMail, FiPhone, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import { RevealOnScroll } from "../RevealOnScroll";
import { socialLinks } from "../../data/socialLinks";

const contactOptions = [
  {
    label: "Email",
    value: "samlitepu0072@gmail.com",
    href: "mailto:samlitepu0072@gmail.com",
    icon: FiMail,
  },
  {
    label: "Call",
    value: "+265 995 380 426",
    href: "tel:+265995380426",
    icon: FiPhone,
  },
  {
    label: "WhatsApp",
    value: "Message me directly",
    href: "https://wa.me/265887043653",
    icon: FiSend,
    external: true,
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    emailjs
      .sendForm(
        "service_l3b91rp",
        "template_m36636i",
        event.target,
        "hln7nJxNXLXnaj4OO"
      )
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Failed to send message. Please try again later.");
      });
  };

  return (
    <section
      id="contact"
      className="home-section relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <RevealOnScroll>
          <div className="contact-banner relative overflow-hidden rounded-[2rem] border border-cyan-200/15 p-7 sm:p-10 lg:p-14">
            <div className="relative z-10">
              <p className="section-eyebrow">Have an idea in mind?</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Let&apos;s make something{" "}
                <span className="text-orange-300">meaningful.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
                Have an idea, a project, or an opportunity? I&apos;d love to
                hear from you.
              </p>
              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {contactOptions.map(
                  ({ label, value, href, icon, external }) => (
                    <a
                      className="contact-option group"
                      href={href}
                      key={label}
                      rel={external ? "noreferrer" : undefined}
                      target={external ? "_blank" : undefined}
                    >
                      <span className="contact-option-icon">
                        {createElement(icon, { "aria-hidden": true })}
                      </span>
                      <span>
                        <span className="block text-sm text-gray-400">
                          {label}
                        </span>
                        <span className="mt-1 block break-words font-medium text-white">
                          {value}
                        </span>
                      </span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-gray-500 transition group-hover:text-cyan-200"
                      />
                    </a>
                  )
                )}
              </div>
              <div className="contact-socials mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-300">
                  Find me online
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map(({ label, href, icon }) => (
                    <a
                      className="social-link"
                      href={href}
                      key={label}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {createElement(icon, { "aria-hidden": true })}
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="contact-banner-glow" aria-hidden="true" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="mx-auto mt-16 max-w-2xl">
            <div className="mb-7 text-center">
              <p className="section-eyebrow">Prefer a message?</p>
              <h3 className="section-title mt-3 text-3xl">Send me a note</h3>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="name">
                Your name
              </label>
              <input
                autoComplete="name"
                className="contact-input"
                id="name"
                name="name"
                onChange={(event) =>
                  setFormData({ ...formData, name: event.target.value })
                }
                placeholder="Your name"
                required
                type="text"
                value={formData.name}
              />
              <label className="sr-only" htmlFor="email">
                Your email
              </label>
              <input
                autoComplete="email"
                className="contact-input"
                id="email"
                name="email"
                onChange={(event) =>
                  setFormData({ ...formData, email: event.target.value })
                }
                placeholder="Your email"
                required
                type="email"
                value={formData.email}
              />
              <label className="sr-only" htmlFor="message">
                Your message
              </label>
              <textarea
                className="contact-input resize-y"
                id="message"
                name="message"
                onChange={(event) =>
                  setFormData({ ...formData, message: event.target.value })
                }
                placeholder="Tell me a little about what you have in mind..."
                required
                rows={5}
                value={formData.message}
              />
              <button className="button-primary w-full" type="submit">
                Send message <FiArrowUpRight aria-hidden="true" />
              </button>
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
