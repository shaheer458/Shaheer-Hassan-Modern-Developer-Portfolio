"use client";
import React from "react";
import Image from "next/image";

const Projects = () => {
  const projects = [
    {
      title: "Bandage E-Commerce Website",
      description:
        "A responsive e-commerce platform offering product listings, cart management, user authentication, and secure checkout workflow.",
      tech: ["Next.js", "Tailwind CSS", "Sanity CMS", "Node.js"],
      link: "https://banadage.vercel.app/",
      github: "https://github.com/shaheer458/Banadage-",
      image: "/images/pic3.png",
    },
    {
      title: "Car Rental Website",
      description:
        "A customer-friendly car rental website with real-time vehicle listings, booking functionality, and integrated payment gateways.",
      tech: ["React", "Sanity CMS", "Node.js", "Tailwind CSS"],
      link: "https://smart-rental-car.vercel.app/",
      github: "https://github.com/shaheer458/smart_rental-car",
      image: "/images/pic4.png",
    },
    {
      title: "Car Rental Dashboard",
      description:
        "An admin dashboard to manage vehicles, customers, and bookings — featuring secure authentication, CRUD operations, and analytics insights.",
      tech: ["Next.js", "Sanity CMS", "Node.js", "Tailwind CSS"],
      link: "https://smart-rental-car.vercel.app/dashboard",
      github: "https://github.com/shaheer458/smart_rental-car/tree/main/app/dashboard",
      image: "/images/pic5.png",
    },
    {
      title: "AI Blog Website",
      description:
        "A smart blogging platform enhanced with AI for content generation, personalized recommendations, and seamless editing with Sanity CMS.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Node.js"],
      link: "https://blog-website-eta.vercel.app/",
      github: "https://github.com/shaheer458/BLOG_Website-",
      image: "/images/pic2.png",
    },
    {
      title: "Voice-Based Virtual Assistant",
      description:
        "An AI-powered assistant leveraging NLP and voice recognition for real-time responses, task automation, and student support through natural conversations.",
      tech: [
        "Next.js",
        "TypeScript",
        "Speech Recognition API",
        "Node.js",
        "Firebase",
      ],
      link: "https://smart-university-portal-with-integr.vercel.app/",
      github: "https://github.com/shaheer458/Smart-University-Portal-with-Integrated-Voice-Assistant",
      image: "/images/pic1.png",
    },
    {
      title: "Weather Dashboard",
      description:
        "A sleek weather app that provides live updates, hourly forecasts, and a 15-day extended outlook with an intuitive, Google-like UI.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "OpenWeatherMap API"],
      link: "https://weather-dashboard-dun-theta.vercel.app/",
      github: "https://github.com/shaheer458/Weather_Dashboard",
      image: "/images/pic 6.png",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h1 className="projects-heading">My Projects</h1>
      <p className="projects-subheading">
        Each project reflects my passion for blending <strong>innovation</strong>,{" "}
        <strong>design</strong>, and <strong>AI-driven logic</strong> to craft
        intuitive web experiences.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image-wrapper">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-tech">
                <span>Tech:</span> {project.tech.join(", ")}
              </p>
              <div className="project-links">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn live"
                >
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn code"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .projects-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #02213f, #0c316d, #000207);
          color: #f8fafc;
          padding: 6rem 2rem;
          text-align: center;
        }

        .projects-heading {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          background: linear-gradient(90deg, #ffffff, #ffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .projects-subheading {
          color: #cbd5e1;
          font-size: clamp(1rem, 2vw, 1.2rem);
          max-width: 750px;
          margin: 0 auto 3rem;
          line-height: 1.6;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.6);
          border-color: rgba(56, 189, 248, 0.4);
        }

        .project-image-wrapper {
          position: relative;
          width: 100%;
          height: 180px;
          border-bottom: 2px solid rgba(56, 189, 248, 0.3);
        }

        .project-content {
          padding: 1.8rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align: left;
        }

        .project-title {
          color: #38bdf8;
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 0.6rem;
        }

        .project-description {
          color: #e2e8f0;
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .project-tech {
          color: #94a3b8;
          font-size: 0.95rem;
          margin-bottom: auto;
        }

        .project-tech span {
          color: #38bdf8;
          font-weight: 600;
        }

        .project-links {
          display: flex;
          justify-content: space-between;
          margin-top: 1.5rem;
          gap: 1rem;
        }

        .project-btn {
          flex: 1;
          padding: 0.7rem 1rem;
          border-radius: 10px;
          font-weight: 600;
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          text-decoration: none;
        }

        .project-btn.live {
          background: linear-gradient(90deg, #22d3ee, #0897da);
          color: #0f172a;
        }

        .project-btn.live:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(34, 211, 238, 0.4);
        }

        .project-btn.code {
          background: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(59, 130, 246, 0.4);
        }

        .project-btn.code:hover {
          background: rgba(59, 130, 246, 0.15);
          border-color: rgba(59, 130, 246, 0.7);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .projects-section {
            padding: 4rem 1.5rem;
          }
          .projects-grid {
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
