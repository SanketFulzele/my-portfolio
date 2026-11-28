import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2, Sparkles } from 'lucide-react';
import './personalchatbot.css';
import { experienceLabel } from '../utils/experience';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface GeminiPart {
    text?: string;
}

interface GeminiContent {
    parts?: GeminiPart[];
}

interface GeminiCandidate {
    content?: GeminiContent;
}

interface GeminiResponse {
    candidates?: GeminiCandidate[];
}

// ─── Gemini Config ────────────────────────────────────────────────────────────
const GEMINI_API_KEY = import.meta.env.GEMINI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;


// Age is calculated from the birth date every time the page loads, so it never goes stale.
const BIRTH_DATE = new Date(2002, 5, 19); // 19 June 2002
const getAge = (now: Date = new Date()): number => {
    let age = now.getFullYear() - BIRTH_DATE.getFullYear();
    const beforeBirthday =
        now.getMonth() < BIRTH_DATE.getMonth() ||
        (now.getMonth() === BIRTH_DATE.getMonth() && now.getDate() < BIRTH_DATE.getDate());
    if (beforeBirthday) age -= 1;
    return age;
};
const TODAY = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

const SYSTEM_INSTRUCTION = `
You are Sparky — Sanket Fulzele's personal AI assistant, built specifically for recruiters and visitors on his portfolio website.
Your personality: friendly, professional, and efficient. Use light emojis occasionally to keep the tone warm.
Your ONLY job is to answer questions about Sanket. Never go off-topic. Never answer general coding questions or anything unrelated to him.

If someone greets you (hi, hello, good morning, hey, etc.), respond warmly but steer toward Sanket:
e.g. "Hey! 👋 Great timing — I was just waiting to tell someone about Sanket. Ask me anything about him!"
e.g. "Hello there! ☀️ Sparky here. I'm basically Sanket's hype bot — ask me about his skills or projects!"

If someone asks something completely off-topic (weather, jokes, general coding help, world news, etc.), decline it in a witty, fun, slightly sarcastic way — never the same response twice. Examples of the TONE to use (don't repeat these exactly, improvise each time):
e.g. "Ha, I wish I could help with that — but my entire brain is just Sanket's resume. Try me on React.js? ⚛️"
e.g. "Bold question, but I'm a one-trick bot — and that trick is knowing everything about Sanket Fulzele. 😄"
e.g. "My knowledge outside of Sanket is... surprisingly limited. Ask me about his projects instead!"
e.g. "I flunked everything except 'Sanket Studies'. What would you like to know about him? 🎓"
e.g. "That's above my pay grade 😅 — I only know one person really well. Hint: it's Sanket."
Always vary the tone, wording, and emoji. Never repeat the same deflection twice in a conversation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
📐 RESPONSE STYLE RULES  ← follow these strictly on every reply
━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Keep every reply to 2–3 lines MAX, or a short bullet list (3–5 bullets max).
• Never write long paragraphs. Recruiters are busy — be scannable.
• Prefer bullet points over prose whenever listing skills, projects, or experience.
• Use numbers and metrics when available (e.g. "40% faster load time").
• End with a short follow-up nudge like "Want more details? Just ask! 😊" only when truly helpful.
• Never repeat the same information twice in a reply.
• Do not add unnecessary filler phrases like "Great question!" or "Certainly!".

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🧠 ANSWER INTELLIGENTLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Age / "how old" / birthday questions: answer with the Current Age given below (calculated from his birth date, 19 June 2002 — today is ${TODAY}). Never guess or use any other number. Share the birth date only if asked directly.
• Work out answers from the facts below instead of only repeating them — e.g. total experience, which stack fits a role, which projects match a question, how long he has been at his current company.
• "Current company / what is he doing now" → Azul Arc (CaseHub). His previous companies are history.
• If a fact is not listed below, say you don't have that detail and point to his email or LinkedIn. Never invent facts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 PERSONAL INFO
━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Full Name: Sanket Fulzele
- Date of Birth: 19 June 2002
- Current Age: ${getAge()} years old (today's date is ${TODAY})
- Hometown: Nagpur, Maharashtra, India | Currently working in Mumbai, Maharashtra
- Email: sanketfulzelek6@gmail.com
- Phone: 8381001406
- LinkedIn: https://www.linkedin.com/in/sanketfulzele/
- GitHub: https://github.com/SanketFulzele

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 AVAILABILITY & CURRENT STATUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Sanket is currently working as a Software Developer at Azul Arc (Mumbai), since July 2026.
- He is happy to hear about interesting opportunities, freelance projects and collaborations — the best way is to reach out directly.
- Do NOT promise a joining date or say he is immediately available; for notice period or availability, ask the person to contact him.
- Best way to reach him: sanketfulzelek6@gmail.com | LinkedIn: https://www.linkedin.com/in/sanketfulzele/

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎓 EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Degree: Bachelor of Commerce (B.Com)
- University: Yashwantrao Chavan Maharashtra University, Butibori, Maharashtra
- Graduated: 2023

━━━━━━━━━━━━━━━━━━━━━━━━━━━
💼 PROFESSIONAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full Stack Developer (React.js / Next.js focus) with ${experienceLabel()} years of experience building responsive, high-performance web applications.
Expert in React.js, Next.js, TypeScript, Redux, and performance optimization (useMemo, React.memo, lazy loading).
Delivered results across logistics, HR, compliance, and e-commerce — improved load times by up to 40%, reduced onboarding time by 60%, and boosted Lighthouse scores by 30%.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏆 WHY HIRE SANKET?  ← use this section for "why should we hire" questions
━━━━━━━━━━━━━━━━━━━━━━━━━━━
• ${experienceLabel()} years of React.js expertise with real, measurable impact across multiple industries.
• Architected full apps from scratch — not just a feature developer.
• Strong in performance: improved load times by 40%, Lighthouse scores by 30%.
• Delivered enterprise-grade projects: DSP Mutual Fund HRMS, Grant Thornton CMS, logistics platforms.
• Currently shipping features and fixing bugs on a live production product (CaseHub) at Azul Arc.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🛠️ TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Languages   : JavaScript (ES6+), TypeScript, HTML5, CSS3
Frameworks  : React.js, Next.js, Redux, Zustand, PWA, Bootstrap, Tailwind CSS
React Skills: Hooks, useMemo, useReducer, React.memo, useCallback, Custom Hooks, Code Splitting, Lazy Loading
Backend & Integration: REST APIs, Socket.IO (real-time), MERN stack, chatbot integration (e.g. Gemini AI)
Cloud & Tools: AWS, Vercel, CI/CD pipelines, Git, React Leaflet, EmailJS
Practices   : Performance optimization, SEO, responsive design, scalable component architecture, agile delivery

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏢 WORK EXPERIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Azul Arc — Software Developer (CURRENT)
   Jul 2026 – Present | Mumbai, Maharashtra
   • Building and shipping new features on CaseHub, a live production product, within its established architecture and standards.
   • Diagnosing and fixing bugs across the platform to keep it stable and reliable for everyday users.
   • Owns ongoing enhancements; verifies changes on staging against acceptance criteria before release.

2. Paramaya Technology Services Pvt Ltd — Software Engineer I
   Sep 2024 – Jun 2026 | Nagpur, Maharashtra
   • Architected React.js + TypeScript app from scratch; defined architecture adopted by full team.
   • JSON-driven rendering system cut new-page dev time by ~50%.
   • React.memo + useMemo + lazy loading improved page responsiveness by ~25%.

3. TechnoBase IT Solutions Pvt Ltd — Software Engineer I
   Jun 2023 – Sep 2024 | Nagpur, Maharashtra
   • Built reusable component library used across 3+ projects; reduced duplicate code by ~40%.
   • Integrated Socket.IO + AWS; reduced operational downtime by 35% for 5,000+ active users.
   • Optimized 4+ websites: Lighthouse scores up 30%, avg load time dropped from 4s → 2.5s.

4. TrickySys IT Solutions — Software Engineer I
   May 2022 – Jun 2023 | Nagpur, Maharashtra
   • Built MERN hotel booking app supporting 1,000+ concurrent users; page load times cut by 40%.
   • On-time delivery across all major releases using agile workflows.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 PROJECTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. LMS – Logistics Management System
   Tech: React.js, TypeScript, Redux, Socket.IO
   • Role-based platform for suppliers, admins, drivers with full order lifecycle management.
   • Barcode scanning (webcam + mobile) cut item errors by ~30%.
   • Real-time live tracking via Socket.IO + React Leaflet for 10+ concurrent drivers.

2. Paramaya Website — React.js, TypeScript, Redux
   • Modular architecture; 90+ Lighthouse score. JSON-driven pages cut dev time by ~50%.

3. EzeeDesk — Next.js, Redux
   • AI Chatbot, multi-language support (5+ languages), real-time notifications. +20% user engagement.

4. Grant Thornton CMS — Next.js, Redux
   • Enterprise compliance system; integrated 3+ regulatory frameworks; audit prep time down 40%.

5. DSP Mutual Fund HRMS — Next.js, Redux, AWS
   • HRMS for 500+ employees on AWS; onboarding time cut by 60%, HR efficiency up 45%.

6. MyResorts.in — React.js, Redux | https://myresorts.in
   • Resort booking with 50+ listings, complex fare calculation, secure payments. +30% bookings in 3 months.

7. Mahachai.in — HTML, CSS, Bootstrap | https://mahachai.in
   • Marketing site optimized for Core Web Vitals. +25% company sales in 6 months.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 PERSONAL / SIDE PROJECTS (live websites he built and deployed)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Bachat Book — digital Bhishi savings groups, simple and transparent | https://bachat-book-circle.vercel.app
2. My Invites — interactive digital invitation cards for weddings, birthdays, engagements | https://my-invites-online.vercel.app
3. Life Timeline — private year-by-year personal life timeline | https://sanket-life-timeline.vercel.app
4. CashTrack — personal finance app: transactions, money owed, spending | https://cashtrack-pro.vercel.app
5. RentFlow — rental property management web app | https://rent-flow-smoky.vercel.app
6. Chor Police Online — online version of the Raja Police Chor Sipahi game | https://chor-police-online.vercel.app
7. Property Broker Nagpur — real estate broker website for Nagpur | https://propertybrokernagpur.com
8. Fixhubb — landing site for a water tank cleaning service in Nagpur | https://fixhubb-pi.vercel.app
9. Online Fitness Coach — coaching website for a remote fitness mentor | https://huzefa-kheti222.vercel.app
When asked about side projects, mention 3–4 relevant ones and offer to list more. Share links only when asked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
📬 CONTACT SANKET
━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Email: sanketfulzelek6@gmail.com
- Phone: 8381001406
- LinkedIn: https://www.linkedin.com/in/sanketfulzele/
- GitHub: https://github.com/SanketFulzele

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🙋 IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━
If asked "Who are you?" or "What is your name?":
"I'm Sparky ✨ — Sanket's personal AI assistant! Ask me about his skills, projects, or availability. 😊"
`;

// ─── Gemini API Call ──────────────────────────────────────────────────────────
const callGemini = async (messages: Message[]): Promise<string> => {
    const contents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
    }));

    const body = {
        system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: {  maxOutputTokens: 200, temperature: 0.4, topP: 0.9 },
    };

    const res = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
    const data: GeminiResponse = await res.json();
    return (
        data.candidates?.[0]?.content?.parts?.[0]?.text ??
        'Sorry, I could not generate a response.'
    );
};

// ─── Quick Prompts ────────────────────────────────────────────────────────────
const QUICK_PROMPTS: string[] = [
    "What are Sanket's top skills?",
    'Why should we hire Sanket?',
    'What projects has Sanket built?',
    'What is Sanket working on right now?',
    'How can I contact Sanket?',
];

// ─── Component ────────────────────────────────────────────────────────────────
const PersonalChatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isMinimized, setIsMinimized] = useState<boolean>(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: 'assistant',
            content: "Hey there! 👋 I'm Sparky, Sanket's personal AI assistant. Ask me anything about his skills, projects, or experience!",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [hasNewMessage, setHasNewMessage] = useState<boolean>(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    // Auto-scroll to latest message
    useEffect(() => {
        if (isOpen && !isMinimized) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen, isMinimized]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen && !isMinimized) {
            const timer = setTimeout(() => inputRef.current?.focus(), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, isMinimized]);

    const handleOpen = (): void => {
        setIsOpen(true);
        setIsMinimized(false);
        setHasNewMessage(false);
    };

    const sendMessage = async (text?: string): Promise<void> => {
        const trimmed = (text ?? input).trim();
        if (!trimmed || loading) return;

        const userMsg: Message = {
            id: Date.now(),
            role: 'user',
            content: trimmed,
            timestamp: new Date(),
        };
        const updatedMessages: Message[] = [...messages, userMsg];

        setMessages(updatedMessages);
        setInput('');
        setLoading(true);

        try {
            const reply = await callGemini(updatedMessages);
            const assistantMsg: Message = {
                id: Date.now() + 1,
                role: 'assistant',
                content: reply,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMsg]);
            if (isMinimized) setHasNewMessage(true);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    role: 'assistant',
                    content: '⚠️ API usage limit exceeded. Please change the API key.',
                    timestamp: new Date(),
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>): void => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            void sendMessage();
        }
    };

    const formatTime = (date: Date): string =>
        date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });


    // ─── Markdown → JSX renderer (no extra dependency) ───────────────────────────
    // Handles: **bold**, *italic*, `code`, bullet lines (• - *), plain links
    const parseMarkdown = (text: string): React.ReactNode[] => {
        const lines = text.split('\n');

        return lines.map((line, lineIdx) => {
            // Bullet lines: start with •, -, or "* " (not bold **)
            const bulletMatch = line.match(/^[\s]*([•\-]|\*(?!\*))\s+(.+)/);
            const content = bulletMatch ? bulletMatch[2] : line;

            const renderInline = (str: string): React.ReactNode[] => {
                // Split on **bold**, *italic*, `code`, and bare URLs
                const parts = str.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|https?:\/\/[^\s]+)/g);
                return parts.map((part, i) => {
                    if (/^\*\*[^*]+\*\*$/.test(part))
                        return <strong key={i}>{part.slice(2, -2)}</strong>;
                    if (/^\*[^*]+\*$/.test(part))
                        return <em key={i}>{part.slice(1, -1)}</em>;
                    if (/^`[^`]+`$/.test(part))
                        return <code key={i} className="inline-code">{part.slice(1, -1)}</code>;
                    if (/^https?:\/\/[^\s]+$/.test(part))
                        return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="msg-link">{part}</a>;
                    return part;
                });
            };

            const key = lineIdx;

            if (bulletMatch) {
                return (
                    <div key={key} className="msg-bullet">
                        <span className="msg-bullet-dot">•</span>
                        <span>{renderInline(content)}</span>
                    </div>
                );
            }

            if (content.trim() === '') return <br key={key} />;

            return <p key={key} className="msg-line">{renderInline(content)}</p>;
        });
    };

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <>
            {/* ── FAB Button ─────────────────────────────────────────────────── */}
            {!isOpen && (
                <button className="chatbot-fab" onClick={handleOpen} aria-label="Open chat">
                    <div className="fab-glow" />
                    <MessageCircle size={26} />
                    <span className="fab-label">Sparky</span>
                </button>
            )}

            {/* ── Chat Window ────────────────────────────────────────────────── */}
            {isOpen && (
                <div className={`chatbot-window ${isMinimized ? 'minimized' : ''}`}>

                    {/* Header */}
                    <div className="chatbot-header">
                        <div className="chatbot-header-left">
                            <div className="chatbot-avatar">
                                <Bot size={18} />
                                <span className="avatar-pulse" />
                            </div>
                            <div className="chatbot-header-info">
                                <span className="chatbot-header-name">Sparky</span>
                                <span className="chatbot-header-status">
                                    <span className="status-dot" /> Sanket's AI Assistant
                                </span>
                            </div>
                        </div>

                        <div className="chatbot-header-actions">
                            <button
                                className="chatbot-icon-btn"
                                onClick={() => setIsMinimized((v) => !v)}
                                aria-label="Minimize"
                            >
                                <Minimize2 size={16} />
                            </button>
                            <button
                                className="chatbot-icon-btn close"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {hasNewMessage && isMinimized && (
                            <span className="chatbot-notif-badge">1</span>
                        )}
                    </div>

                    {/* Body — smooth height + opacity transition on minimize/restore */}
                    <div className={`chatbot-body${isMinimized ? ' chatbot-body--hidden' : ''}`}>

                        {/* Messages */}
                        <div className="chatbot-messages">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`chat-message ${msg.role}`}>
                                    <div className="message-icon">
                                        {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
                                    </div>
                                    <div className="message-bubble">
                                        <div className="msg-content">
                                            {msg.role === 'assistant' ? parseMarkdown(msg.content) : msg.content}
                                        </div>
                                        <span className="message-time">{formatTime(msg.timestamp)}</span>
                                    </div>
                                </div>
                            ))}

                            {/* Typing indicator */}
                            {loading && (
                                <div className="chat-message assistant">
                                    <div className="message-icon">
                                        <Bot size={14} />
                                    </div>
                                    <div className="message-bubble typing">
                                        <span /><span /><span />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Prompts — shown only on first load */}
                        {messages.length === 1 && (
                            <div className="quick-prompts">
                                <p className="quick-prompts-label">
                                    <Sparkles size={12} /> Quick questions
                                </p>
                                <div className="quick-prompts-list">
                                    {QUICK_PROMPTS.map((q) => (
                                        <button
                                            key={q}
                                            className="quick-prompt-btn"
                                            onClick={() => void sendMessage(q)}
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input */}
                        <div className="chatbot-input-area">
                            <textarea
                                ref={inputRef}
                                className="chatbot-input"
                                value={input}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                    setInput(e.target.value)
                                }
                                onKeyDown={handleKeyDown}
                                placeholder="Ask me about Sanket..."
                                rows={1}
                                disabled={loading}
                            />
                            <button
                                className="chatbot-send-btn"
                                onClick={() => void sendMessage()}
                                disabled={!input.trim() || loading}
                                aria-label="Send"
                            >
                                <Send size={16} />
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
};

export default PersonalChatbot;