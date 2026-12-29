import { useState } from "react";
import emailjs from "@emailjs/browser";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_l3b91rp",          // VITE_SERVICE_ID
        "template_m36636i",         // VITE_TEMPLATE_ID
        e.target,
        "hln7nJxNXLXnaj4OO"         // VITE_PUBLIC_KEY
      )
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Failed to send message. Please try again later.");
      })
      .finally(() => setIsSending(false));
  };

  const change = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="section">
      <h2 className="title">Get in touch</h2>
      <form className="module max-w-xl space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          Name
          <input className="field" name="name" required value={formData.name} onChange={change} />
        </label>
        <label className="block">
          Email
          <input className="field" type="email" name="email" required value={formData.email} onChange={change} />
        </label>
        <label className="block">
          Message
          <textarea className="field" name="message" rows={5} required value={formData.message} onChange={change} />
        </label>
        <button type="submit" className="btn" disabled={isSending}>
          {isSending ? "Sending..." : "Send message"}
        </button>
      </form>
    </section>
  );
};
