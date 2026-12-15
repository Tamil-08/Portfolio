import { useState, useRef, useEffect } from "react";

const QUICK = [
  "What are Tamil's skills?",
  "Show me projects",
  "Is Tamil available for work?",
  "How to contact Tamil?",
];

// keyword -> answer (works for typed messages too)
const KNOWLEDGE = [
  {
    keys: ["skill", "tech", "stack", "know"],
    reply:
      "Tamil is a Full Stack Developer: React, Node.js, Java, Spring Boot, MySQL, plus Generative AI APIs (Gemini, OpenAI) and AI agents. Click 'My Skills' to explore 👇",
    go: "#services",
  },
  {
    keys: ["project", "work", "built", "portfolio"],
    reply: "Here are Tamil's projects 🚀 You can also see more on github.com/Tamil-08",
    go: "#work",
  },
  {
    keys: ["available", "hire", "job", "freelance", "fiverr", "open"],
    reply:
      "Yes! Tamil is open to Software Engineer / IT Support roles and freelance work (bug fixing, content writing). Use the Contact section 📩",
    go: "#contact",
  },
  {
    keys: ["contact", "email", "mail", "reach", "phone"],
    reply: "You can reach Tamil through the Contact form below 📩",
    go: "#contact",
  },
  {
    keys: ["education", "college", "degree", "study"],
    reply: "Tamil completed B.Sc. Computer Science at N.M.S.S.V.N College, Madurai, and a Full Stack course at BeeStrive Solutions.",
    go: "#about",
  },
  {
    keys: ["hi", "hello", "hey", "vanakkam"],
    reply: "Vanakkam! 👋 Ask me about Tamil's skills, projects, or availability.",
  },
];

const FALLBACK =
  "I'm not sure about that 😅 Try asking about skills, projects, education, or contact. Or use the Contact section to message Tamil directly.";

function getReply(text) {
  const t = text.toLowerCase();
  return KNOWLEDGE.find((k) => k.keys.some((key) => t.includes(key))) || { reply: FALLBACK };
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 I'm Tamil's assistant. How can I help you?" },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text) => {
    const q = text.trim();
    if (!q) return;
    const { reply, go } = getReply(q);
    setMessages((m) => [...m, { from: "user", text: q }, { from: "bot", text: reply, go }]);
    setInput("");
  };
return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[100] w-[calc(100vw-2rem)] sm:w-80 h-[28rem] max-h-[75vh] flex flex-col rounded-2xl overflow-hidden border border-gray-300 dark:border-white/30 bg-white dark:bg-darkTheme shadow-2xl">
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 bg-purple-600 text-white">
            <div>
              <p className="font-semibold text-sm">Tamil's Assistant</p>
              <p className="text-xs opacity-80">Ask me anything 🌱</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-lg leading-none">
              ✕
            </button>
          </div>

          {/* messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`px-3 py-2 rounded-2xl max-w-[85%] ${
                    m.from === "user"
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-white"
                  }`}
                >
                  {m.text}
                </div>
                {m.go && (
                  <a
                    href={m.go}
                    onClick={() => setOpen(false)}
                    className="text-xs text-purple-500 mt-1 underline"
                  >
                    Take me there →
                  </a>
                )}
              </div>
            ))}

            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs px-3 py-1 rounded-full border border-purple-500 text-purple-600 dark:text-purple-300 hover:bg-purple-600 hover:text-white transition"
                >
                  {q}
                </button>
              ))}
            </div>
            <div ref={endRef} />
          </div>

          {/* input */}
          <div className="flex gap-2 p-3 border-t border-gray-200 dark:border-white/20">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Type your question..."
              className="flex-1 px-3 py-2 text-sm rounded-full border border-gray-300 dark:border-white/30 bg-transparent outline-none focus:border-purple-500"
            />
            <button
              onClick={() => send(input)}
              className="px-4 rounded-full bg-purple-600 text-white text-sm hover:bg-purple-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* floating button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
        className="fixed bottom-6 right-4 sm:right-6 z-[100] w-14 h-14 rounded-full bg-purple-600 text-white text-2xl shadow-xl hover:scale-110 duration-300 flex items-center justify-center"
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}
