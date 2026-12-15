import React, { useState } from "react";

/**
 * TAMIL AI — local portfolio assistant (no API required).
 *
 * Add <ChatWidget /> once inside App.jsx.
 * The action links scroll to sections with these IDs:
 *   work/projects: id="work" (or id="projects")
 *   about:         id="about"
 *   skills:        id="services" (or id="skills")
 *   contact:       id="contact"
 */
const SUGGESTIONS = [
  "Tell me about Tamil's projects",
  "What technologies does he use?",
  "Tell me about Tamil",
  "How can I contact Tamil?",
];

function getLocalReply(question) {
  const q = question.toLowerCase();

  if (q.includes("project") || q.includes("work") || q.includes("built")) {
    return {
      text:
        "Tamil has worked on projects including Ultron (a voice-based AI assistant), Movistream (a React OTT application), and a Distributed Financial Transaction Processing System built with Java and Spring Boot. Explore the portfolio's project section to see more details.",
      actions: [
        { label: "View projects", target: "#work" },
        { label: "Contact Tamil", target: "#contact" },
      ],
    };
  }

  if (q.includes("technolog") || q.includes("skill") || q.includes("stack")) {
    return {
      text:
        "Tamil's technical toolkit includes Java, JavaScript, React, Spring Boot, REST APIs, MySQL, Python, Git, and AI integrations. Visit the skills section for the technologies shown on this portfolio.",
      actions: [
        { label: "View skills", target: "#services" },
        { label: "View projects", target: "#work" },
      ],
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return {
      text:
        "Want to discuss an opportunity or a project? Open the contact section and send Tamil a message. He'd be happy to hear from you.",
      actions: [{ label: "Go to contact", target: "#contact" }],
    };
  }

  if (q.includes("about") || q.includes("who") || q.includes("tamil")) {
    return {
      text:
        "Tamil Kumaran B is a Computer Science graduate and aspiring full-stack developer interested in building practical web applications and AI-powered experiences. Explore his profile, skills, and work using the links below.",
      actions: [
        { label: "About Tamil", target: "#about" },
        { label: "View projects", target: "#work" },
        { label: "Contact", target: "#contact" },
      ],
    };
  }

  return {
    text:
      "I can help you explore Tamil's portfolio. Ask about his projects, technical skills, background, or how to contact him.",
    actions: [
      { label: "View projects", target: "#work" },
      { label: "View skills", target: "#services" },
      { label: "Contact Tamil", target: "#contact" },
    ],
  };
}

function scrollToSection(target) {
  const sectionId = target.replace("#", "");
  const aliases = {
    work: ["work", "projects", "project"],
    projects: ["projects", "work", "project"],
    services: ["services", "skills", "skill"],
    skills: ["skills", "services", "skill"],
    about: ["about"],
    contact: ["contact"],
  };

  const candidates = aliases[sectionId] || [sectionId];
  const section = candidates
    .map((id) => document.getElementById(id))
    .find(Boolean);

  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    // Keep the anchor behavior useful if the section is on another route.
    window.location.hash = sectionId;
  }
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = (value = input) => {
    const question = value.trim();
    if (!question) return;

    const reply = getLocalReply(question);
    setMessages((current) => [
      ...current,
      { role: "user", text: question },
      { role: "assistant", text: reply.text, actions: reply.actions },
    ]);
    setInput("");
  };

  const handleAction = (target) => {
    setIsOpen(false);
    // Wait for the chat panel to close before scrolling to the page section.
    window.setTimeout(() => scrollToSection(target), 120);
  };

  return (
    <>
      <style>{`
        .tamil-ai-launcher {
          position: fixed; right: 26px; bottom: 26px; z-index: 9998;
          width: 66px; height: 66px; border-radius: 50%;
          display: grid; place-items: center; cursor: pointer;
          color: #061323; background: linear-gradient(145deg, #54efff, #078cff);
          border: 1px solid rgba(125, 239, 255, .9);
          box-shadow: 0 0 18px rgba(0, 190, 255, .65), 0 0 42px rgba(0, 125, 255, .25);
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .tamil-ai-launcher:hover { transform: translateY(-3px); box-shadow: 0 0 24px rgba(0, 210, 255, .85); }
        .tamil-ai-launcher svg { width: 29px; height: 29px; }
        .tamil-ai-window {
          position: fixed; right: 26px; bottom: 108px; z-index: 9999;
          width: min(410px, calc(100vw - 28px)); height: min(620px, calc(100dvh - 140px));
          display: flex; flex-direction: column; overflow: hidden;
          color: #eaf7ff; background: rgba(3, 13, 29, .97);
          border: 1px solid rgba(0, 195, 255, .7); border-radius: 22px;
          box-shadow: 0 0 0 1px rgba(30, 139, 255, .15), 0 0 32px rgba(0, 160, 255, .22);
          backdrop-filter: blur(18px);
          animation: tamilAiIn .22s ease-out;
        }
        @keyframes tamilAiIn { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .tamil-ai-header {
          display: flex; align-items: center; gap: 12px; padding: 17px;
          border-bottom: 1px solid rgba(0, 195, 255, .35);
          background: linear-gradient(110deg, rgba(0, 173, 255, .12), rgba(5, 17, 37, .3));
        }
        .tamil-ai-avatar {
          flex: 0 0 48px; width: 48px; height: 48px; display: grid; place-items: center;
          color: #52eaff; border: 1px solid #13bdf5; border-radius: 50%;
          background: radial-gradient(circle at 50% 35%, #123b61, #07172b 70%);
          box-shadow: 0 0 14px rgba(0, 190, 255, .25);
        }
        .tamil-ai-avatar svg { width: 27px; height: 27px; }
        .tamil-ai-heading { min-width: 0; flex: 1; }
        .tamil-ai-heading strong { display: block; font-size: 16px; letter-spacing: .08em; }
        .tamil-ai-subtitle { margin-top: 4px; color: #a9c7dc; font-size: 12px; }
        .tamil-ai-online { color: #35e7a0; }
        .tamil-ai-close { width: 34px; height: 34px; border: 0; border-radius: 9px; color: #d9f5ff; background: transparent; font-size: 25px; cursor: pointer; }
        .tamil-ai-close:hover { background: rgba(255,255,255,.08); }
        .tamil-ai-body { flex: 1; overflow-y: auto; padding: 18px 16px; scrollbar-width: thin; scrollbar-color: #12658c transparent; }
        .tamil-ai-welcome { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 20px; }
        .tamil-ai-mini-avatar { flex: 0 0 32px; width: 32px; height: 32px; display: grid; place-items: center; color: #52eaff; background: #0b2944; border: 1px solid #087da9; border-radius: 50%; }
        .tamil-ai-mini-avatar svg { width: 18px; height: 18px; }
        .tamil-ai-bubble {
          max-width: 90%; padding: 12px 14px; border: 1px solid rgba(27, 128, 185, .35);
          border-radius: 4px 16px 16px 16px; background: linear-gradient(145deg, #10233d, #0a192d);
          color: #e8f5ff; font-size: 13px; line-height: 1.6; overflow-wrap: anywhere;
        }
        .tamil-ai-bubble strong { color: #37dcff; font-weight: 600; }
        .tamil-ai-section-label { margin: 0 0 10px 2px; color: #40dfff; font-size: 12px; font-weight: 700; letter-spacing: .04em; }
        .tamil-ai-suggestions { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-bottom: 18px; }
        .tamil-ai-suggestion {
          min-height: 62px; padding: 10px; text-align: left; cursor: pointer;
          color: #dceeff; font-size: 12px; line-height: 1.45;
          background: rgba(10, 34, 58, .8); border: 1px solid rgba(0, 194, 255, .7);
          border-radius: 13px; transition: background .2s, transform .2s, border-color .2s;
        }
        .tamil-ai-suggestion:hover { background: rgba(0, 130, 190, .2); border-color: #63eaff; transform: translateY(-2px); }
        .tamil-ai-message { display: flex; margin: 12px 0; }
        .tamil-ai-message.user { justify-content: flex-end; }
        .tamil-ai-message.assistant { align-items: flex-start; gap: 8px; }
        .tamil-ai-message .tamil-ai-bubble { max-width: calc(100% - 42px); }
        .tamil-ai-message.user .tamil-ai-bubble {
          color: #fff; border-color: rgba(0, 166, 255, .6);
          border-radius: 15px 4px 15px 15px; background: linear-gradient(120deg, #087dd8, #0756ad);
        }
        .tamil-ai-actions { display: flex; flex-wrap: wrap; gap: 7px; margin: 9px 0 4px 40px; }
        .tamil-ai-action {
          padding: 8px 11px; color: #45dfff; background: rgba(0, 140, 205, .12);
          border: 1px solid rgba(0, 194, 255, .65); border-radius: 999px;
          font-size: 11px; font-weight: 600; cursor: pointer; transition: .2s ease;
        }
        .tamil-ai-action:hover { color: #041729; background: #4bdfff; }
        .tamil-ai-footer { padding: 12px 14px 13px; border-top: 1px solid rgba(0, 195, 255, .25); background: rgba(2, 10, 23, .8); }
        .tamil-ai-input-wrap { display: flex; align-items: center; gap: 8px; padding: 6px 7px 6px 13px; border: 1px solid rgba(0, 194, 255, .75); border-radius: 15px; background: rgba(7, 23, 42, .95); }
        .tamil-ai-input { flex: 1; min-width: 0; padding: 9px 0; border: 0; outline: 0; color: #f2fbff; background: transparent; font: inherit; font-size: 13px; }
        .tamil-ai-input::placeholder { color: #7894ad; }
        .tamil-ai-send { flex: 0 0 39px; width: 39px; height: 39px; display: grid; place-items: center; border: 0; border-radius: 12px; color: #03172b; cursor: pointer; background: linear-gradient(145deg, #54efff, #078cff); }
        .tamil-ai-send:disabled { opacity: .45; cursor: not-allowed; }
        .tamil-ai-send svg { width: 19px; height: 19px; }
        .tamil-ai-powered { margin-top: 9px; color: #718da7; text-align: center; font-size: 10px; letter-spacing: .04em; }
        @media (max-width: 520px) {
          .tamil-ai-window { right: 10px; bottom: 88px; width: calc(100vw - 20px); height: min(590px, calc(100dvh - 112px)); border-radius: 18px; }
          .tamil-ai-launcher { right: 17px; bottom: 17px; width: 58px; height: 58px; }
          .tamil-ai-header { padding: 14px; } .tamil-ai-body { padding: 15px 12px; }
          .tamil-ai-suggestions { gap: 7px; } .tamil-ai-suggestion { min-height: 58px; padding: 8px; font-size: 11px; }
        }
      `}</style>

      {isOpen && (
        <section className="tamil-ai-window" aria-label="Tamil AI chat assistant">
          <header className="tamil-ai-header">
            <div className="tamil-ai-avatar" aria-hidden="true"><RobotIcon /></div>
            <div className="tamil-ai-heading">
              <strong>TAMIL AI</strong>
              <div className="tamil-ai-subtitle">AI Developer Assistant <span className="tamil-ai-online">● Online</span></div>
            </div>
            <button className="tamil-ai-close" onClick={() => setIsOpen(false)} aria-label="Close chat" type="button">×</button>
          </header>

          <div className="tamil-ai-body">
            <div className="tamil-ai-welcome">
              <div className="tamil-ai-mini-avatar" aria-hidden="true"><RobotIcon /></div>
              <div className="tamil-ai-bubble">
                Hello! I'm <strong>Tamil's AI assistant.</strong> 👋
                <br />Ask me about his projects, skills, background, or contact details.
              </div>
            </div>

            {messages.length === 0 && (
              <>
                <p className="tamil-ai-section-label">✦ &nbsp; TRY ASKING</p>
                <div className="tamil-ai-suggestions">
                  {SUGGESTIONS.map((suggestion) => (
                    <button className="tamil-ai-suggestion" key={suggestion} type="button" onClick={() => sendMessage(suggestion)}>
                      {suggestion} &nbsp;›
                    </button>
                  ))}
                </div>
              </>
            )}

            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`}>
                <div className={`tamil-ai-message ${message.role}`}>
                  {message.role === "assistant" && <div className="tamil-ai-mini-avatar" aria-hidden="true"><RobotIcon /></div>}
                  <div className="tamil-ai-bubble">{message.text}</div>
                </div>
                {message.role === "assistant" && message.actions?.length > 0 && (
                  <div className="tamil-ai-actions">
                    {message.actions.map((action) => (
                      <button className="tamil-ai-action" key={action.label} type="button" onClick={() => handleAction(action.target)}>
                        {action.label} ↗
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <footer className="tamil-ai-footer">
            <form className="tamil-ai-input-wrap" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
              <input className="tamil-ai-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Message Tamil AI" />
              <button className="tamil-ai-send" type="submit" disabled={!input.trim()} aria-label="Send message"><SendIcon /></button>
            </form>
            <div className="tamil-ai-powered">✦ &nbsp; PORTFOLIO ASSISTANT · LOCAL MODE</div>
          </footer>
        </section>
      )}

      <button className="tamil-ai-launcher" type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close Tamil AI chat" : "Open Tamil AI chat"} aria-expanded={isOpen}>
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>
    </>
  );
}

function RobotIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="2.3" r="1.1" fill="currentColor" />
      <rect x="4" y="6" width="16" height="13" rx="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M2.5 10v5M21.5 10v5M8 22h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="9" cy="12" r="1.1" fill="currentColor" /><circle cx="15" cy="12" r="1.1" fill="currentColor" />
      <path d="M9 15.5c1.7 1.2 4.3 1.2 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-3.5 2v-5.1A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="8.5" cy="11.5" r="1" fill="currentColor" /><circle cx="12.5" cy="11.5" r="1" fill="currentColor" /><circle cx="16.5" cy="11.5" r="1" fill="currentColor" />
    </svg>
  );
}
function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" fill="currentColor" />
      <path d="m10.1 13.9 4.5-4.5" stroke="#0878c7" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
