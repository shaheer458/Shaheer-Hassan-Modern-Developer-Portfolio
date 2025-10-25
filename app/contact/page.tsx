"use client";
import React, { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { BsTelephone } from "react-icons/bs";

// ✅ Type-safe mock Firebase functions
const mockAddDoc = async (
  collection: string,
  data: Record<string, unknown>
): Promise<void> => {
  console.log("Mock add to:", collection, data);
  return new Promise((res) => setTimeout(res, 1000));
};

const mockTimestamp = { now: () => new Date() };

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const contactDetails = [
    {
      icon: <MdOutlineEmail size={22} />,
      value: "shaheerhassan830@gmail.com",
      link: "mailto:shaheerhassan830@gmail.com",
    },
    {
      icon: <BsTelephone size={22} />,
      value: "(+92) 313-3305615",
      link: "tel:+923133305615",
    },
  ];

  const socialLinks = [
    { href: "https://github.com/shaheer458", icon: <FaGithub /> },
    {
      href: "https://www.linkedin.com/in/shaheer-hassan-b293272b7/",
      icon: <FaLinkedin />,
    },
    { href: "mailto:shaheerhassan830@gmail.com", icon: <FaEnvelope /> },
    {
      href: "https://www.facebook.com/shaheer.khanzada.479712?mibextid=ZbWKwL",
      icon: <FaFacebook />,
    },
    { href: "https://wa.me/923133305615", icon: <FaWhatsapp /> },
  ];

  // ✅ Typed change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) return setErrors(v);
    setLoading(true);
    try {
      await mockAddDoc("contacts", {
        ...formData,
        createdAt: mockTimestamp.now(),
      });
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h1 className="contact-heading">Get in Touch</h1>
      <p className="contact-subtitle">
        Have a project idea, internship, or collaboration in mind? Let’s build
        something impactful together.
      </p>

      {/* Contact Info + Social Links */}
      <div className="contact-info">
        <div className="contact-details">
          {contactDetails.map((item, i) => (
            <a key={i} href={item.link} className="detail-item">
              {item.icon}
              <span>{item.value}</span>
            </a>
          ))}
        </div>

        <div className="socials">
          {socialLinks.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`hero-icon ${
                s.href.includes("facebook")
                  ? "facebook"
                  : s.href.includes("wa.me")
                  ? "whatsapp"
                  : ""
              }`}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="contact-card form-card">
        <label>Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Subject</label>
        <input
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Collaboration, Project..."
        />
        {errors.subject && <p className="error">{errors.subject}</p>}

        <label>Message</label>
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message here..."
        />
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {submitted && <p className="success">✅ Message sent successfully!</p>}
      </form>

      {/* ✅ CSS remains unchanged */}
      <style jsx>{`
        .contact-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #02213f, #0c316d, #000207);
          color: #f8fafc;
          padding: 6rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .contact-heading {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          background: linear-gradient(90deg, #ffffff, #ffffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }
        .contact-subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: #cbd5e1;
          margin-bottom: 3rem;
          max-width: 750px;
        }
        .contact-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 1.05rem;
        }
        .detail-item svg {
          color: #38bdf8;
        }
        .detail-item:hover {
          color: #22d3ee;
        }
        .socials {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .hero-icon {
          font-size: 1.6rem;
          color: #fff;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          transition: 0.3s;
        }
        .hero-icon.facebook {
          background: #1877f2;
        }
        .hero-icon.whatsapp {
          background: #25d366;
        }
        .hero-icon:hover {
          transform: scale(1.1);
          filter: brightness(1.15);
        }
        .form-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 2rem;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
          max-width: 600px;
          width: 100%;
          transition: all 0.3s ease;
        }
        .form-card label {
          display: block;
          text-align: left;
          font-weight: 600;
          color: #22d3ee;
          margin-bottom: 0.3rem;
        }
        .form-card input,
        .form-card textarea {
          width: 100%;
          padding: 0.8rem;
          border-radius: 8px;
          border: 1px solid #334155;
          background: #0f172a;
          color: #e2e8f0;
          margin-bottom: 1rem;
        }
        button {
          background: linear-gradient(90deg, #22d3ee, #0897da);
          color: #0f172a;
          padding: 0.9rem 2rem;
          border-radius: 50px;
          border: none;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: 0.3s;
          width: 100%;
        }
        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(34, 211, 238, 0.6);
        }
        button:disabled {
          background: #334155;
          cursor: not-allowed;
        }
        .error {
          color: #ff6b6b;
          font-size: 0.9rem;
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
        }
        .success {
          color: #4ade80;
          margin-top: 1rem;
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .contact-section {
            padding: 4rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
