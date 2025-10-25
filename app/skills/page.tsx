"use client";
import React from "react";

const Skills = () => {
  const skills = [
    {
      category: "Programming Languages",
      items: ["Python", "JavaScript (ES6+)", "TypeScript", "C++"],
    },
    {
      category: "Frontend Development",
      items: ["Next.js", "React.js", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      category: "Backend & Databases",
      items: [
        "Flask",
        "Node.js",
        "Express.js",
        "MySQL",
        "Firebase",
        "Sanity CMS",
      ],
    },
    {
      category: "AI & NLP Tools",
      items: [
        "PyTorch",
        "LangChain",
        "OpenAI API",
        "Streamlit",
        "Chainlit",
      ],
    },
    {
      category: "Developer Tools & Platforms",
      items: [
        "Git & GitHub",
        "VS Code",
        "Vercel",
        "Netlify",
        "Figma",
      ],
    },
  ];

  return (
    <section className="skills-section">
      {/* Heading */}
      <h1 className="skills-heading">Skills & Expertise</h1>
      <p className="skills-subtitle">
        I specialize in combining <strong>AI, NLP,</strong> and{" "}
        <strong>full-stack development</strong> to create intelligent,
        user-centric web experiences that blend creativity with technology.
      </p>

      {/* Grid Layout */}
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <h3>{skill.category}</h3>
            <ul>
              {skill.items.map((item, i) => (
                <li key={i}>✦ {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Styles */}
      <style jsx>{`
        .skills-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #02213f, #0c316d, #000207);
          color: #f8fafc;
          padding: 6rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: center;
          scroll-margin-top: 5rem;
        }

        .skills-heading {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          background: linear-gradient(90deg, #ffffff, #ffffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .skills-subtitle {
          font-size: clamp(1rem, 2.3vw, 1.15rem);
          color: #cbd5e1;
          margin-bottom: 3rem;
          max-width: 800px;
          line-height: 1.8;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          width: 100%;
          margin-top: 1rem;
        }

        .skill-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 2rem;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
          text-align: left;
        }

        .skill-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.6);
          border-color: rgba(56, 189, 248, 0.4);
        }

        .skill-card h3 {
          color: #38bdf8;
          font-size: 1.4rem;
          margin-bottom: 1rem;
        }

        .skill-card ul {
          list-style: none;
          padding: 0;
        }

        .skill-card li {
          color: #e5e7eb;
          font-size: 1.05rem;
          line-height: 1.8;
        }

        @media (max-width: 767px) {
          .skills-section {
            padding: 4rem 1.5rem;
          }
          .skills-grid {
            gap: 1.5rem;
          }
          .skill-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
