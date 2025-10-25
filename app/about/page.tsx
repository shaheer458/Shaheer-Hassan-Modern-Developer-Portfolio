"use client";
import React from "react";

const About = () => {
  return (
    <section className="about-section">
      {/* Heading */}
      <h1 className="about-heading">About Me</h1>
      <p className="about-subtitle">
        {/* <b>
          A blend of technology, creativity, and curiosity — building the future
          with AI and modern web.
        </b> */}
      </p>

      {/* Intro */}
      <p className="about-intro">
        I’m <strong>Shaheer Hassan</strong> — a passionate{" "}
        <strong>Information Technology graduate (QUEST University, 2021–2025)</strong> 
        driven by a deep interest in <strong>AI, NLP, and modern web experiences</strong>.
        My mission is to create intelligent, human-centered digital interfaces that feel
        natural, efficient, and inspiring.
      </p>

      <p className="about-intro">
        I believe in merging <strong>innovation with simplicity</strong>. Whether it’s
        developing AI-powered assistants, voice interfaces, or full-stack web apps,
        I aim to make technology more accessible and intuitive for everyone.
      </p>

      {/* Highlights */}
      <div className="about-grid">
        <div className="about-card">
          <h3>💡 Expertise</h3>
          <p>
            Skilled in <strong>Next.js, React, Flask, and Python</strong> — with
            growing command over <strong>AI/ML, NLP, and Web 3.0</strong>. I
            specialize in creating seamless user experiences and intelligent
            system integrations.
          </p>
        </div>

        <div className="about-card">
          <h3>🧠 Experience</h3>
          <p>
            With over <strong>2 years of experience</strong> as a home tutor and
            hands-on developer, I’ve worked on impactful projects like a{" "}
            <strong>Flask-based Voice Assistant</strong>, completed a{" "}
            <strong>Web Development Internship</strong>, and participated in{" "}
            <strong>AI and coding hackathons</strong>.
          </p>
        </div>

        <div className="about-card">
          <h3>🚀 Vision</h3>
          <p>
            To design and build <strong>AI-driven interfaces</strong> that
            empower people — bridging human emotion with digital intelligence.
            I want to lead innovation where <strong>creativity meets code</strong>.
          </p>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .about-section {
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

        .about-heading {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          background: linear-gradient(90deg, #ffffff, #ffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .about-subtitle {
          font-size: clamp(1rem, 2.5vw, 1.25rem);
          color: #cbd5e1;
          margin-bottom: 2rem;
          max-width: 750px;
        }

        .about-intro {
          font-size: clamp(1rem, 2.3vw, 1.15rem);
          max-width: 800px;
          line-height: 1.8;
          color: #e2e8f0;
          margin-bottom: 2rem;
        }

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1100px;
          width: 100%;
          margin-top: 2rem;
        }

        .about-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 2rem;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.6);
          border-color: rgba(56, 189, 248, 0.4);
        }

        .about-card h3 {
          color: #38bdf8;
          font-size: 1.4rem;
          margin-bottom: 0.8rem;
        }

        .about-card p {
          color: #e5e7eb;
          font-size: 1.05rem;
          line-height: 1.6;
        }

        @media (max-width: 767px) {
          .about-section {
            padding: 4rem 1.5rem;
          }
          .about-grid {
            gap: 1.5rem;
          }
          .about-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
