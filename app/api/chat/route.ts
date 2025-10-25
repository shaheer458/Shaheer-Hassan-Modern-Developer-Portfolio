import { NextResponse } from "next/server";
import portfolioData from "@/data/portfolioData";

let lastIntent: string | null = null; // Track last detected intent (for follow-ups)

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const lowerMsg = message.toLowerCase();
    let reply =
      "I'm not sure about that. You can ask me about my skills, projects, experience, or education.";
    let intent: string | null = null;

    // 👋 Greetings
    if (/hi|hello|hey|salam|assalam|how are you/i.test(lowerMsg)) {
      reply =
        "Hey there! I'm **Shaheer Hassan**, a passionate Web & AI developer from Pakistan 🇵🇰. How can I assist you today?";
    }

    // 🧠 Skills
    else if (/skill|technolog|tech stack/i.test(lowerMsg)) {
      lastIntent = "skills";
      reply = `Here are my core skills: ${portfolioData.skills.join(
        ", "
      )}. Would you like to visit my full **Skills Page**?`;
    }

    // 🚀 Projects
    else if (/project|portfolio|work/i.test(lowerMsg)) {
      lastIntent = "projects";
      reply = `Some of my recent projects include: ${portfolioData.projects
        .map((p) => p.title)
        .join(", ")}. Want to check out my **Projects Page**?`;
    }

    // 💼 Experience
    else if (/experience|intern|work history|background/i.test(lowerMsg)) {
      lastIntent = "experience";
      reply = `Here’s a quick overview of my experience: ${portfolioData.experience
        .map((exp) => `${exp.role} at ${exp.company}`)
        .join("; ")}. Would you like to explore my **Experience Page**?`;
    }

    // 🎓 Education
    else if (/education|study|university|degree/i.test(lowerMsg)) {
      lastIntent = "education";
      reply = `I completed my **Bachelor’s in Information Technology** from **Quaid-e-Awam University of Engineering, Science & Technology (QUEST)**, batch 2021–2025.`;
    }

    // 🌐 Contact or Socials
    else if (/contact|email|linkedin|github/i.test(lowerMsg)) {
      reply = `You can reach me through:
- 📧 Email: ${portfolioData.socials.email}
- 💼 LinkedIn: ${portfolioData.socials.linkedin}
- 🧠 GitHub: ${portfolioData.socials.github}`;
    }

    // 👍 Follow-up confirmation (Yes → navigate)
    else if (/yes|sure|ok|yeah/i.test(lowerMsg) && lastIntent) {
      intent = lastIntent;
      reply = `Perfect! Redirecting you to my ${lastIntent
        .charAt(0)
        .toUpperCase()}${lastIntent.slice(1)} Page... 🚀`;
      lastIntent = null;
    }

    // ❓Fallback for unknown queries
    else if (/who|you|your name/i.test(lowerMsg)) {
      reply =
        "I'm Shaheer Hassan — a tech enthusiast who blends **AI, NLP, and modern web** to create smart, user-focused applications.";
    }

    return NextResponse.json({ reply, intent });
  } catch (error) {
    console.error("Chatbot API error:", error);
    return NextResponse.json({
      reply: "⚠️ Sorry, something went wrong while processing your request.",
      intent: null,
    });
  }
}
