import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { STUDIO_DATA } from "../data/studioData";

const QUICK_PROMPTS = [
  "How fast is the 48-hour draft?",
  "What services do you build?",
  "Show client launches & review",
  "How do we get a quote?"
];

function isTanglish(text) {
  return /\b(vanakkam|evalo|evlo|epdi|eppadi|venum|pannalam|panalam|panunga|iruka|iruku|sollu|kedaikuma|mudiyuma|enna|ena|machan|thambi|anna|seri|tamil|tanglish|thanglish)\b/i.test(
    text
  );
}

function wantsEnglish(text) {
  return /\b(english|eng)\b/i.test(text) && !/\b(tanglish|thanglish|tamil)\b/i.test(text);
}

function getSmartLocalReply(input, userTurnCount, context) {
  const clean = input.trim();
  const q = clean.toLowerCase();
  const founder = STUDIO_DATA.brand.founder;

  // Explicit request to speak English
  if (wantsEnglish(clean) && clean.length < 40) {
    return `Of course! Let's continue in English. Are you planning a new business website, an online store, or a custom Admin CRM?`;
  }

  // Explicit request to speak Tamil/Tanglish
  if (/\b(tamil|tanglish|thanglish)\b/i.test(clean) && clean.length < 40) {
    return `Sure, Tanglish-la pesalam! Puthiya website, e-commerce store, illa Admin CRM—enna build panna plan panreenga?`;
  }

  const ta = !wantsEnglish(clean) && (isTanglish(clean) || context.lang === "ta");

  // Detect phone / email (lead captured!)
  const hasPhone = /(\+?\d[\d\s-]{8,14}\d)/.test(clean);
  const hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(clean);
  if (hasPhone || hasEmail) {
    return ta
      ? `Super, details note pannitten! Keela irukkura "Prefer a person? Chat on WhatsApp" button tap pannunga — unga details & chat direct-ah ${founder}-ku send aagidum, udane reply pannuvaru!`
      : `Got it, thank you! Tap "Prefer a person? Chat on WhatsApp" below so your details reach ${founder} directly—he'll reply right away with a clear plan.`;
  }

  // Warm greetings (checked BEFORE name detection!)
  if (/^(hi|hello|hey|hii+|yo|bro|good\s*(morning|afternoon|evening))[\s!?.]*$/i.test(q)) {
    return `Hi there! It's great to hear from you. Are you planning a new business website, an online store, or a custom Admin CRM?`;
  }

  if (/^(vanakkam|machan|da|thambi|anna)[\s!?.]*$/i.test(q)) {
    return `Vanakkam! Harrington Studio-la irundhu pesuren. Puthiya website, e-commerce store, illa Admin CRM—enna build panna plan panreenga?`;
  }

  // Thanks / closing
  if (/\b(thanks|thank you|ok thanks|super|awesome|nandri|seri ok|cool)\b/i.test(q) && clean.length < 28) {
    return ta
      ? `Anytime! Ethavathu doubt irundha kelunga, illa direct-ah WhatsApp-la ${founder}-oda pesalam.`
      : `Happy to help! Feel free to ask anything else, or tap WhatsApp below whenever you'd like to talk straight with ${founder}.`;
  }

  // Detect name-only reply after we asked for it
  if (
    userTurnCount >= 2 &&
    clean.split(/\s+/).length <= 3 &&
    /^[a-zA-Z\s.]+$/.test(clean) &&
    !/^(hi|hey|hello|ok|okay|yes|yeah|yep|no|nope|sure|fine|good|nice|great|thanks|thank you|price|cost|services|work|english|tamil|tanglish|thanglish|vanakkam|machan|bro|da|yo|help|quote|draft|website|crm|store|booking|seo|how|what|why|when|where|super|awesome|cool|nandri|test)$/i.test(q)
  ) {
    return ta
      ? `Nice meeting you, ${clean}! Enna type website or system venum (Business site, Store, CRM)? Share panna ${founder} exact timeline & quote sollalam.`
      : `Nice to meet you, ${clean}! Could you also share your WhatsApp number or what kind of website you're planning so ${founder} can follow up personally?`;
  }

  let reply = "";

  if (q.includes("48") || q.includes("draft") || q.includes("fast") || q.includes("time") || q.includes("long") || q.includes("week") || q.includes("days") || q.includes("epdi")) {
    reply = ta
      ? `Kickoff panna 48 hours-la live interactive first draft kaattuvom! Brand websites 5–7 days-la launch aagum, full multi-page + Admin CRM systems 1–3 weeks-la mudiyum.`
      : `You get a live, interactive first look within 48 hours of kickoff! Most luxury brand websites launch in 5–7 days, and full multi-page + Admin CRM builds take 1–3 weeks.`;
  } else if (q.includes("price") || q.includes("cost") || q.includes("quote") || q.includes("budget") || q.includes("evalo") || q.includes("evlo") || q.includes("fee") || q.includes("charge") || q.includes("rate")) {
    reply = ta
      ? `Fixed template rate illama, unga exact requirements-ku transparent direct-founder pricing kuduppom (zero agency middlemen!). UPI, Bank Transfer, Wise, Payoneer & Cards accept panrom — WhatsApp-la scope sonna same day written quote tharuvom.`
      : `We keep pricing transparent and direct-founder (no bloated agency retainers). We accept UPI, Bank Transfer, Wise, Payoneer & Cards—share your scope and we'll send a written quote the same day.`;
  } else if (q.includes("crm") || q.includes("admin") || q.includes("dashboard") || q.includes("invoice") || q.includes("tracker") || q.includes("supabase")) {
    reply = ta
      ? `Yes, custom live Admin CRMs build panrom! Order tracking, lead pipeline, PDF invoicing, role-based access & Supabase cloud sync ellam included—already New Look Designer Studio-ku live-la run aagudhu.`
      : `Yes, we engineer custom cloud-synced Admin CRMs with order tracking, lead management, role-based access, and PDF invoicing—already live in production for New Look Designer Studio!`;
  } else if (q.includes("ecom") || q.includes("store") || q.includes("shop") || q.includes("catalog") || q.includes("booking") || q.includes("appointment")) {
    reply = ta
      ? `E-commerce stores, filterable catalogs, gallery archives (404+ items handled smoothly!) & direct WhatsApp appointment booking flows build panrom—fast mobile checkout experience-oda.`
      : `Yes, we build e-commerce catalogs, filterable galleries (even 400+ item archives), and one-tap WhatsApp booking flows designed for fast mobile conversions.`;
  } else if (q.includes("seo") || q.includes("google") || q.includes("rank") || q.includes("speed") || q.includes("mobile") || q.includes("redesign")) {
    reply = ta
      ? `Ellam websites-um mobile-first React, Core Web Vitals speed, on-page SEO, JSON-LD schema, sitemap & AI-search (llms.txt) ready-ah build panrom—existing slow site redesign-um panlam!`
      : `Every site ships mobile-first with Core Web Vitals speed, clean on-page SEO, structured JSON-LD schema, sitemap, and AI-search readiness. We also redesign and speed up existing sites.`;
  } else if (q.includes("service") || q.includes("build") || q.includes("what do you") || q.includes("enna") || q.includes("ai") || q.includes("automation")) {
    reply = ta
      ? `Harrington Studio-la 6 core services build panrom:\n• Luxury Brand & Business Websites\n• E-Commerce, Catalogs & WhatsApp Booking\n• Custom Web Apps & Live Admin CRMs\n• AI Assistants & Lead Automations\n• KPI Analytics Dashboards\n• Redesign, Speed & Cloud Care`
      : `Harrington Studio builds 6 core capabilities:\n• Business & Luxury Brand Websites\n• E-Commerce, Catalogs & WhatsApp Booking\n• Custom Web Apps & Live Admin CRMs\n• AI Assistants & Business Automations\n• KPI & Analytics Dashboards\n• Site Redesign, Speed & Cloud Care`;
  } else if (q.includes("work") || q.includes("client") || q.includes("review") || q.includes("portfolio") || q.includes("launch") || q.includes("trust") || q.includes("proof")) {
    reply = ta
      ? `Unga trust-ku live client proof & showcases:\n• New Look Designer Studio (Chennai) — 7-page couture site + 404+ gallery + live Admin CRM (5/5 review)\n• ChikaraTech — India, Malaysia & Japan EdTech + Enterprise IT platform\n• Sol & Root — Luxury Vedic Apothecary D2C storefront\n• Kestrel Architecture — London & UK architectural portfolio + 3-stage brief\n• Aura Heights — Cinematic 3D WebGL real-estate showcase\n/work page-la ellathayum live-ah paarunga!`
      : `Here are our live launches & concept showcases:\n• New Look Designer Studio (Chennai) — 7-page couture site + 404+ gallery + Supabase Admin CRM, rated 5/5.\n• ChikaraTech — cross-border JLPT N5 Japanese School & Enterprise IT hub.\n• Sol & Root — luxury Vedic Apothecary D2C storefront with live Ritual Bag.\n• Kestrel Architecture — UK architectural portfolio & 3-stage brief configurator.\n• Aura Heights — cinematic luxury real estate showcase with interactive WebGL 3D tower model.\nExplore all five live on /work!`;
  } else if (q.includes("revision") || q.includes("change") || q.includes("support") || q.includes("host") || q.includes("domain") || q.includes("ssl")) {
    reply = ta
      ? `Changes ketta hesitation illama prompt-ah update pannuvom! Plus Vercel cloud hosting, custom domain, SSL & full handover walkthrough ellam handle panrom.`
      : `We handle revisions promptly without hesitation, and take care of fast Vercel cloud hosting, custom domain + SSL setup, QA across devices, and team handover.`;
  } else if (q.includes("international") || q.includes("dubai") || q.includes("uk") || q.includes("us") || q.includes("malaysia") || q.includes("singapore") || q.includes("where") || q.includes("location") || q.includes("contact") || q.includes("call") || q.includes("whatsapp") || q.includes("email")) {
    reply = ta
      ? `${founder} Chennai-la irundhu India & worldwide (Malaysia, Singapore, UAE, UK, US — ${STUDIO_DATA.brand.timeZones}) remote clients-ku work panraru.\nWhatsApp/Call: ${STUDIO_DATA.brand.phoneDisplay}\nEmail: ${STUDIO_DATA.brand.email}`
      : `${founder} works directly with clients from Chennai across India and worldwide (${STUDIO_DATA.brand.timeZones}).\nWhatsApp/Call: ${STUDIO_DATA.brand.phoneDisplay}\nEmail: ${STUDIO_DATA.brand.email}`;
  } else if (q.includes("restaurant") || q.includes("cafe") || q.includes("clinic") || q.includes("salon") || q.includes("gym") || q.includes("boutique") || q.includes("fashion") || q.includes("real estate") || q.includes("doctor") || q.includes("school") || q.includes("business")) {
    reply = ta
      ? `Semma niche! Indha business-ku mobile-first luxury site + WhatsApp/appointment booking + Google Maps SEO set panna direct inquiries romba improve aagum. 48 hours-la first look draft kaattalam!`
      : `Great fit! For that niche, a fast luxury website paired with WhatsApp booking, gallery showcase, and local Google SEO consistently drives more inquiries—and we can show you an interactive first look in 48 hours.`;
  } else {
    reply = ta
      ? `Nalla question! Unakku exact-ah enna website or software feature venum nu konjam details sollu—48-hour first draft, CRM, booking flow, ethu venaalum clear-ah guide panren.`
      : `Great question! Could you share a bit more about your business and what you'd like the website to do? I can walk you through our 48-hour draft, features, and timeline.`;
  }

  // Natural concierge follow-up
  if (userTurnCount === 2) {
    reply += ta
      ? `\n\nIdhu unga 2nd question — unga name & WhatsApp number share panna ${founder} direct-ah connect pannalam!`
      : `\n\nSince this is your second question, could you please share your name and WhatsApp number so ${founder} can reach out directly?`;
  } else if (userTurnCount >= 4 && !hasPhone && !hasEmail) {
    reply += ta
      ? `\n\nReady na keela WhatsApp tap panni indha chat-ah direct-ah ${founder}-ku anupunga!`
      : `\n\nWhenever you're ready, tap WhatsApp below to send this chat straight to ${founder} for a same-day quote.`;
  }

  return reply;
}

export default function HarringtonAssistant() {
  const { brand } = STUDIO_DATA;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Welcome to Harrington Studio. Ask about our 48-hour first draft, process, live builds, or direct-founder pricing—or message Selvakumar directly on WhatsApp."
    }
  ]);
  const endRef = useRef(null);
  const timerRef = useRef(null);
  const apiUnavailableRef = useRef(Boolean(import.meta.env.DEV));

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const sendQuestion = async (text) => {
    const clean = text.trim();
    if (!clean || isTyping) return;

    const nextMessages = [...messages, { role: "user", text: clean }];
    const userCount = nextMessages.filter((m) => m.role === "user").length;
    const prevLang = (() => {
      for (let i = messages.length - 1; i >= 0; i--) {
        if (messages[i].role !== "user") continue;
        if (wantsEnglish(messages[i].text)) return "en";
        if (isTanglish(messages[i].text)) return "ta";
      }
      return "en";
    })();

    setMessages(nextMessages);
    setDraft("");
    setIsTyping(true);

    const startTime = Date.now();
    let finalReply = "";

    if (!apiUnavailableRef.current) {
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: nextMessages.slice(-10) })
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) finalReply = data.reply;
        } else if (res.status === 404 || res.status === 503) {
          apiUnavailableRef.current = true;
        }
      } catch {
        apiUnavailableRef.current = true;
      }
    }

    if (!finalReply) {
      finalReply = getSmartLocalReply(clean, userCount, { lang: prevLang });
    }

    const minTypingMs = 580 + Math.min(clean.length * 6, 360);
    const remaining = Math.max(0, minTypingMs - (Date.now() - startTime));

    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: finalReply }]);
      setIsTyping(false);
    }, remaining);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(draft);
  };

  const userMessages = messages.filter((m) => m.role === "user").map((m) => m.text);
  const waText = userMessages.length
    ? `Hi Selvakumar, I chatted with Harrington Assistant:\n${userMessages
        .slice(-4)
        .map((m) => `• ${m}`)
        .join("\n")}\n\nLet's discuss my project!`
    : "Hi Selvakumar, I'd like to discuss a website or CRM project with Harrington Studio.";
  const waHref = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="hai-widget">
      {open && (
        <section className="hai-panel" aria-label="Harrington AI Assistant">
          <header className="hai-head">
            <div className="hai-head-id">
              <span className="hai-avatar" aria-hidden="true">
                <MessageCircle size={14} />
              </span>
              <div>
                <strong>Studio Concierge</strong>
                <span className="hai-status">
                  <span className="hai-dot" aria-hidden="true" />
                  Quick answers · Direct handoff
                </span>
              </div>
            </div>
            <button
              type="button"
              className="hai-close"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
            >
              <X size={16} />
            </button>
          </header>

          <div className="hai-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`hai-msg hai-msg--${msg.role}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="hai-msg hai-msg--ai hai-typing" aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="hai-chips">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="hai-chip"
                onClick={() => sendQuestion(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="hai-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your question..."
              aria-label="Ask Harrington Assistant"
            />
            <button
              type="submit"
              className="hai-send"
              disabled={isTyping}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hai-wa-link"
          >
            <MessageCircle size={14} />
            <span>Prefer a person? Chat on WhatsApp</span>
          </a>
        </section>
      )}

      <button
        type="button"
        className="hai-trigger"
        aria-expanded={open}
        aria-label="Studio Concierge"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="hai-trigger-icon" aria-hidden="true">
          {open ? <X size={15} /> : <MessageCircle size={15} />}
        </span>
        <span className="hai-trigger-label">Concierge</span>
        <span className="hai-dot" aria-hidden="true" />
      </button>
    </div>
  );
}
