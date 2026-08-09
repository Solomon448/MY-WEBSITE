import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  ExternalLink, 
  Sparkles, 
  PhoneCall, 
  CheckCheck, 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Calendar, 
  DollarSign, 
  ShoppingBag, 
  Zap, 
  ShieldCheck,
  Briefcase,
  Globe,
  ArrowUpRight,
  Linkedin,
  FileCode2
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  isFaqAnswer?: boolean;
}

interface FaqItem {
  id: string;
  category: 'Shopify' | 'Pricing' | 'Process' | 'AI & Automation';
  question: string;
  answer: string;
  icon: React.ReactNode;
}

interface WorkingPlatform {
  id: string;
  name: string;
  role: string;
  badge: string;
  description: string;
  iconBg: string;
  textColor: string;
  borderColor: string;
  url: string;
  icon: React.ReactNode;
  stats: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Shopify',
    question: 'How long does a Shopify store redesign take?',
    answer: 'Starter landing pages take 5–7 business days, while full custom Shopify ecommerce stores take 2–3 weeks from kickoff to launch.',
    icon: <ShoppingBag className="w-4 h-4 text-[#0eb0a4]" />,
  },
  {
    id: 'faq-2',
    category: 'Pricing',
    question: 'What are your payment terms and pricing tiers?',
    answer: 'We operate on a 50% upfront deposit and 50% upon final launch approval. Starter packages begin at $750, Shopify Pro at $1,800, and Enterprise AI at $3,500.',
    icon: <DollarSign className="w-4 h-4 text-emerald-400" />,
  },
  {
    id: 'faq-3',
    category: 'Shopify',
    question: 'Can you migrate my store from Wix/Squarespace to Shopify?',
    answer: 'Yes! We securely migrate all products, customer data, and blog history to Shopify without losing SEO rankings or experiencing downtime.',
    icon: <ShoppingBag className="w-4 h-4 text-[#0eb0a4]" />,
  },
  {
    id: 'faq-4',
    category: 'AI & Automation',
    question: 'How does the WhatsApp AI Assistant integration work?',
    answer: 'We train a custom AI model on your business knowledge to automatically answer customer FAQs, book meetings, and collect leads 24/7 directly on WhatsApp.',
    icon: <Zap className="w-4 h-4 text-[#25D366]" />,
  },
  {
    id: 'faq-5',
    category: 'Process',
    question: 'How many design revisions are included?',
    answer: 'All projects include structured feedback rounds (2 to Unlimited depending on tier) until you are 100% satisfied with the outcome.',
    icon: <ShieldCheck className="w-4 h-4 text-blue-400" />,
  },
  {
    id: 'faq-6',
    category: 'Process',
    question: 'What is needed to get started with Solomon?',
    answer: 'Simply choose a package or book a call! We will guide you through a short 5-minute onboarding form to gather your goals and assets.',
    icon: <Calendar className="w-4 h-4 text-purple-400" />,
  },
];

const WORKING_PLATFORMS: WorkingPlatform[] = [
  {
    id: 'upwork',
    name: 'Upwork',
    role: 'Top Rated Shopify & Web Specialist',
    badge: '⭐ 100% Job Success',
    description: 'Hire securely via Upwork escrow with verified client contracts, hourly tracking, or fixed milestone budgets.',
    iconBg: 'bg-[#14a800]/20',
    textColor: 'text-[#14a800]',
    borderColor: 'border-[#14a800]/50',
    url: 'https://www.upwork.com/freelancers/~0158a74e50e938fcf5',
    icon: (
      <svg className="w-5 h-5 fill-current text-[#14a800]" viewBox="0 0 24 24">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-10.54c-4.258 0-7.733 3.475-7.733 7.733 0 .918.164 1.802.46 2.624L9.12 6.577H6.071v5.719c0 1.942-1.58 3.522-3.522 3.522-1.942 0-3.522-1.58-3.522-3.522V6.577H0v5.719c0 3.597 2.926 6.523 6.523 6.523 2.378 0 4.463-1.282 5.589-3.197l.808 3.731h3.048l-.517-2.391c1.026.541 2.167.838 3.385.838 4.258 0 7.733-3.475 7.733-7.733s-3.475-7.733-7.733-7.733z" />
      </svg>
    ),
    stats: 'Verified Freelancer • Direct Escrow'
  },
  {
    id: 'behance',
    name: 'Behance',
    role: 'UI/UX & Portfolio Showcase',
    badge: '🎨 50+ Case Studies',
    description: 'Explore full high-resolution UI mockups, interactive prototypes, and behind-the-scenes design case studies.',
    iconBg: 'bg-[#1769ff]/20',
    textColor: 'text-[#1769ff]',
    borderColor: 'border-[#1769ff]/50',
    url: 'https://www.behance.net/solomonelijah',
    icon: (
      <svg className="w-5 h-5 fill-current text-[#1769ff]" viewBox="0 0 24 24">
        <path d="M22 7h-7v-2h7v2zm1.726 10c0 2.174-1.802 4-4.226 4-2.822 0-4.5-1.908-4.5-4.5 0-2.617 1.761-4.5 4.5-4.5 2.502 0 4.226 1.767 4.226 4.364 0 .227-.016.438-.035.636h-6.868c.088 1.13.916 1.8 2.177 1.8 1.05 0 1.745-.48 2.059-1.22l2.667.42zm-4.226-5.8c-1.127 0-1.892.68-2.062 1.6h4.122c-.085-.92-.79-1.6-2.06-1.6zm-10.5 6.8c1.378 0 2.5-.788 2.5-2 0-.825-.494-1.472-1.222-1.745.541-.282.922-.84.922-1.555 0-1.18-.988-1.9-2.2-1.9h-4.2v7.2h4.2zm-2.2-5.4h1.8c.552 0 1 .313 1 .8 0 .486-.448.8-1 .8h-1.8v-1.6zm0 3.2h2c.607 0 1.1.358 1.1.9 0 .542-.493.9-1.1.9h-2v-1.8z" />
      </svg>
    ),
    stats: 'Design Portfolio • High Res Visuals'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    role: 'Professional Profile & Endorsements',
    badge: '💼 Verified Network',
    description: 'Connect directly with Solomon Elijah, view client testimonials, work history, and industry articles.',
    iconBg: 'bg-[#0a66c2]/20',
    textColor: 'text-[#0a66c2]',
    borderColor: 'border-[#0a66c2]/50',
    url: 'https://www.linkedin.com/in/solomon-elijah',
    icon: <Linkedin className="w-5 h-5 text-[#0a66c2]" />,
    stats: 'Direct Networking • B2B Contracts'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    role: 'Direct 1-on-1 Chat & Voice',
    badge: '⚡ Instant Reply 24/7',
    description: 'Chat in real-time, send voice notes, share wireframes, or jump on a quick WhatsApp audio call.',
    iconBg: 'bg-[#25D366]/20',
    textColor: 'text-[#25D366]',
    borderColor: 'border-[#25D366]/50',
    url: 'https://wa.me/2349021234567?text=Hi%20Solomon,%20I%20saw%20your%20website%20and%20want%20to%20discuss%20a%20project.',
    icon: <PhoneCall className="w-5 h-5 text-[#25D366]" />,
    stats: 'Mobile Chat • Voice & Project Briefing'
  },
  {
    id: 'fiverr',
    name: 'Fiverr Pro',
    role: 'Ecommerce & Custom Web Redesign',
    badge: '🚀 Level 2 Verified',
    description: 'Order structured gig packages for Shopify theme setup, landing page design, and speed optimization.',
    iconBg: 'bg-[#1dbf73]/20',
    textColor: 'text-[#1dbf73]',
    borderColor: 'border-[#1dbf73]/50',
    url: 'https://www.fiverr.com/s/3kYzb2',
    icon: (
      <svg className="w-5 h-5 fill-current text-[#1dbf73]" viewBox="0 0 24 24">
        <path d="M23 12c0 6.075-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1s11 4.925 11 11zm-7.2 4.8h-2.1v-4.5H12v4.5H9.9v-6.9h2.1v1.1c.5-.8 1.4-1.2 2.3-1.2h1.5v2.4h-1.2c-.6 0-.9.3-.9.9v3.7zm2.4-6.9h2.1v6.9h-2.1v-6.9zm1-2.1c-.7 0-1.2-.5-1.2-1.2s.5-1.2 1.2-1.2 1.2.5 1.2 1.2-.5 1.2-1.2 1.2z" />
      </svg>
    ),
    stats: 'Fixed Packages • Fast Turnaround'
  },
  {
    id: 'github',
    name: 'GitHub',
    role: 'Code Repositories & Tech Stack',
    badge: '💻 Verified Code',
    description: 'Review custom React components, Tailwind styling systems, and full-stack API integrations.',
    iconBg: 'bg-white/10',
    textColor: 'text-slate-200',
    borderColor: 'border-white/30',
    url: 'https://github.com/solomonelijah',
    icon: <FileCode2 className="w-5 h-5 text-slate-200" />,
    stats: 'Open Source • Clean Architecture'
  },
];

export const WhatsAppChatbot: React.FC<{
  onOpenBookingWithService?: (serviceName: string) => void;
}> = ({ onOpenBookingWithService }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'platforms' | 'faq'>('chat');
  const [faqSearch, setFaqSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: '👋 Hello! I am Solomon Elijah’s AI Assistant. You can chat with me, hire Solomon directly via Upwork/LinkedIn, or view quick FAQs!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping, activeTab]);

  const directWhatsAppUrl = 'https://wa.me/2349021234567?text=Hi%20Solomon,%20I%20am%20interested%20in%20working%20with%20you%20on%20my%20website.';

  const handleSendMessage = (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "I'd be glad to help! Solomon specializes in Shopify redesigns, WordPress builds, and conversion optimization. You can hire him on Upwork, Behance, LinkedIn, or message him directly on WhatsApp!";
      const lower = textToSend.toLowerCase();

      if (lower.includes('upwork') || lower.includes('contract') || lower.includes('escrow')) {
        replyText = "Yes! Solomon is a Top Rated freelancer on Upwork with 100% Job Success. You can hire him directly on Upwork with fixed or hourly contracts.";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('budget') || lower.includes('fee')) {
        replyText = "Packages start at $750 for landing pages, $1,800 for full custom Shopify stores, and $3,500 for custom enterprise sites with WhatsApp AI integration.";
      } else if (lower.includes('timeline') || lower.includes('time') || lower.includes('days') || lower.includes('weeks')) {
        replyText = "Most projects launch within 5 to 14 business days, depending on scope and requirements.";
      } else if (lower.includes('contact') || lower.includes('call') || lower.includes('meet') || lower.includes('book')) {
        replyText = "Awesome! You can click 'START A PROJECT' on the page, book a call directly, or switch to our 'PLATFORMS' tab to hire Solomon on Upwork or message on WhatsApp.";
      } else if (lower.includes('behance') || lower.includes('portfolio') || lower.includes('work')) {
        replyText = "You can view Solomon's full design portfolio on Behance or check out the Featured Projects section on this website!";
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 900);
  };

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-[#034A46] text-white border border-[#0eb0a4] shadow-[0_8px_30px_rgba(14,176,164,0.4)] hover:bg-[#056a64] hover:scale-105 transition-all duration-300 cursor-pointer group"
          aria-label="Open Chat & Hire Software"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-[#09090b] rounded-full animate-pulse" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="font-mono text-[10px] text-[#0eb0a4] font-extrabold uppercase leading-none flex items-center gap-1">
              <span>CHAT & HIRE HUB</span>
            </p>
            <p className="font-display text-xs font-bold text-white leading-tight">
              Upwork • WhatsApp • AI
            </p>
          </div>
        </button>
      )}

      {/* Floating Chat & Platforms Modal Window */}
      {isOpen && (
        <div className="fixed bottom-4 sm:bottom-6 right-2 sm:right-6 z-50 w-[96vw] sm:w-[440px] h-[580px] max-h-[88vh] rounded-3xl bg-[#0b1012] border border-[#0eb0a4]/40 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden animate-fade-in font-body">
          
          {/* Header */}
          <div className="p-3.5 sm:p-4 bg-[#0e1618] border-b border-white/10 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#034A46] border border-[#0eb0a4] flex items-center justify-center text-white font-bold shadow-md">
                    <Bot className="w-5 h-5 text-[#0eb0a4]" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#0e1618] rounded-full" />
                </div>
                <div>
                  <h4 className="font-bebas text-lg font-bold text-white tracking-wide flex items-center gap-1.5 leading-none">
                    ELIJDEV CHAT SOFTWARE
                    <span className="px-1.5 py-0.5 rounded bg-[#034A46] text-[#0eb0a4] text-[9px] font-mono font-extrabold uppercase">
                      24/7 ONLINE
                    </span>
                  </h4>
                  <p className="font-montserrat text-[11px] text-slate-300">
                    Solomon Elijah • Upwork & WhatsApp Specialist
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Platform Quick Badges Row inside Header */}
            <div className="flex items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar">
              <a
                href="https://www.upwork.com/freelancers/~0158a74e50e938fcf5"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-lg bg-[#14a800]/15 border border-[#14a800]/40 text-[10px] font-mono font-bold text-[#14a800] hover:bg-[#14a800] hover:text-white transition-all flex items-center gap-1 shrink-0"
              >
                <span>UPWORK</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href="https://www.behance.net/solomonelijah"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-lg bg-[#1769ff]/15 border border-[#1769ff]/40 text-[10px] font-mono font-bold text-[#1769ff] hover:bg-[#1769ff] hover:text-white transition-all flex items-center gap-1 shrink-0"
              >
                <span>BEHANCE</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href="https://www.linkedin.com/in/solomon-elijah"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-lg bg-[#0a66c2]/15 border border-[#0a66c2]/40 text-[10px] font-mono font-bold text-[#0a66c2] hover:bg-[#0a66c2] hover:text-white transition-all flex items-center gap-1 shrink-0"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-[10px] font-mono font-bold text-[#25D366] hover:bg-[#25D366] hover:text-black transition-all flex items-center gap-1 shrink-0"
              >
                <span>WHATSAPP</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Navigation Mode Switcher: Chat vs Platforms vs FAQs */}
          <div className="grid grid-cols-3 bg-[#080c0e] border-b border-white/10 text-[11px] font-mono font-bold">
            <button
              onClick={() => setActiveTab('chat')}
              className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'chat'
                  ? 'border-[#0eb0a4] text-white bg-[#034A46]/30'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0eb0a4]" />
              <span>LIVE CHAT</span>
            </button>

            <button
              onClick={() => setActiveTab('platforms')}
              className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'platforms'
                  ? 'border-[#0eb0a4] text-white bg-[#034A46]/30'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#14a800]" />
              <span>PLATFORMS</span>
            </button>

            <button
              onClick={() => setActiveTab('faq')}
              className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'faq'
                  ? 'border-[#0eb0a4] text-white bg-[#034A46]/30'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#0eb0a4]" />
              <span>FAQs</span>
            </button>
          </div>

          {/* TAB 1: LIVE CHAT VIEW */}
          {activeTab === 'chat' && (
            <>
              {/* Quick Info Bar */}
              <div className="bg-[#034A46]/20 border-b border-[#0eb0a4]/20 px-3.5 py-1.5 flex items-center justify-between text-[11px] text-[#0eb0a4]">
                <span className="font-montserrat font-medium flex items-center gap-1 truncate">
                  <Sparkles className="w-3 h-3 shrink-0" /> Ask AI or pick a platform below
                </span>
                <button
                  onClick={() => setActiveTab('platforms')}
                  className="font-mono font-bold hover:underline flex items-center gap-1 shrink-0 text-white"
                >
                  Platforms →
                </button>
              </div>

              {/* Messages Body */}
              <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#080c0e]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3 text-[13px] font-montserrat leading-relaxed shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-[#034A46] text-white rounded-br-none border border-[#0eb0a4]/50'
                          : 'bg-[#121a1d] text-slate-200 rounded-bl-none border border-white/10'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-400 font-mono">
                        <span>{msg.time}</span>
                        {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-[#0eb0a4]" />}
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-[#121a1d] border border-white/10 rounded-2xl p-3 text-xs text-slate-400 flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#0eb0a4] animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-[#0eb0a4] animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-[#0eb0a4] animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Action Chips for Working Platforms */}
              <div className="px-3 py-2 bg-[#0a0f11] border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
                <a
                  href="https://www.upwork.com/freelancers/~0158a74e50e938fcf5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full bg-[#14a800]/20 border border-[#14a800]/50 text-[11px] font-mono font-bold text-[#14a800] hover:bg-[#14a800] hover:text-white whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1"
                >
                  💚 Hire on Upwork
                </a>
                <a
                  href="https://www.behance.net/solomonelijah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full bg-[#1769ff]/20 border border-[#1769ff]/50 text-[11px] font-mono font-bold text-[#1769ff] hover:bg-[#1769ff] hover:text-white whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1"
                >
                  🎨 View Behance
                </a>
                <a
                  href="https://www.linkedin.com/in/solomon-elijah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full bg-[#0a66c2]/20 border border-[#0a66c2]/50 text-[11px] font-mono font-bold text-[#0a66c2] hover:bg-[#0a66c2] hover:text-white whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1"
                >
                  💼 LinkedIn Profile
                </a>
                <button
                  onClick={() => handleSendMessage('What are your Shopify design prices?')}
                  className="px-2.5 py-1 rounded-full bg-[#121a1d] border border-white/10 text-[11px] font-montserrat text-slate-300 hover:text-white hover:border-[#0eb0a4] whitespace-nowrap cursor-pointer shrink-0"
                >
                  💰 Pricing
                </button>
              </div>

              {/* Input & Direct Actions */}
              <div className="p-3 bg-[#0e1618] border-t border-white/10 space-y-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask AI or type a message..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#080c0e] border border-white/15 text-white text-xs font-montserrat focus:outline-none focus:border-[#0eb0a4]"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-[#034A46] text-white hover:bg-[#056a64] border border-[#0eb0a4] transition-colors cursor-pointer shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://www.upwork.com/freelancers/~0158a74e50e938fcf5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-[#14a800] hover:bg-[#118f00] text-white font-extrabold text-[11px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>HIRE ON UPWORK</span>
                  </a>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-black font-extrabold text-[11px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>WHATSAPP CHAT</span>
                  </a>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: WORKING PLATFORMS SHOWCASE */}
          {activeTab === 'platforms' && (
            <div className="flex-1 p-3.5 overflow-y-auto bg-[#080c0e] space-y-3">
              <div className="p-3 rounded-2xl bg-[#034A46]/20 border border-[#0eb0a4]/30 text-xs space-y-1">
                <p className="font-mono font-bold text-[#0eb0a4] uppercase flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> VERIFIED WORKING PLATFORMS
                </p>
                <p className="font-montserrat text-slate-300 text-[11px] leading-relaxed">
                  Hire Solomon on your preferred marketplace or platform with 100% verified contracts and escrows:
                </p>
              </div>

              {WORKING_PLATFORMS.map((platform) => (
                <div
                  key={platform.id}
                  className={`p-3.5 rounded-2xl bg-[#101719] border ${platform.borderColor} hover:border-white/40 transition-all flex flex-col justify-between gap-2.5 group`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2.5 rounded-xl ${platform.iconBg} shrink-0`}>
                        {platform.icon}
                      </div>
                      <div>
                        <h5 className="font-display text-sm font-bold text-white flex items-center gap-2">
                          {platform.name}
                          <span className={`text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-black/40 ${platform.textColor}`}>
                            {platform.badge}
                          </span>
                        </h5>
                        <p className="font-mono text-[10px] text-slate-400">
                          {platform.role}
                        </p>
                      </div>
                    </div>

                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-xl ${platform.iconBg} hover:brightness-125 transition-all shrink-0 cursor-pointer`}
                      aria-label={`Open ${platform.name}`}
                    >
                      <ArrowUpRight className={`w-4 h-4 ${platform.textColor}`} />
                    </a>
                  </div>

                  <p className="font-montserrat text-[12px] text-slate-300 leading-relaxed">
                    {platform.description}
                  </p>

                  <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/5">
                    <span>{platform.stats}</span>
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-bold hover:underline ${platform.textColor}`}
                    >
                      Open Profile →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: INTERACTIVE FAQ DIRECTORY VIEW */}
          {activeTab === 'faq' && (
            <div className="flex-1 flex flex-col bg-[#080c0e] overflow-hidden">
              
              {/* FAQ Search Bar */}
              <div className="p-3 bg-[#0e1618] border-b border-white/10 space-y-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    placeholder="Search FAQs (pricing, Shopify, timeline...)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080c0e] border border-white/15 text-white text-xs font-montserrat focus:outline-none focus:border-[#0eb0a4]"
                  />
                </div>

                {/* Categories Pill Bar */}
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-1">
                  {['All', 'Shopify', 'Pricing', 'Process', 'AI & Automation'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors ${
                        selectedCategory === cat
                          ? 'bg-[#034A46] text-[#0eb0a4] font-extrabold border border-[#0eb0a4]/40'
                          : 'bg-[#121a1d] text-slate-400 hover:text-white border border-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* FAQ Accordion List */}
              <div className="flex-1 p-3 overflow-y-auto space-y-2">
                {filteredFaqs.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs font-montserrat">
                    No FAQs matching "{faqSearch}". Try typing in Live Chat!
                  </div>
                ) : (
                  filteredFaqs.map((faq) => {
                    const isExpanded = expandedFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-2xl bg-[#101719] border border-white/10 overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                          className="w-full p-3 text-left flex items-center justify-between gap-2 hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg bg-[#034A46]/30 shrink-0">
                              {faq.icon}
                            </div>
                            <span className="font-display text-xs font-bold text-white leading-snug">
                              {faq.question}
                            </span>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-[#0eb0a4] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-3 pb-3 pt-1 border-t border-white/5 bg-[#080c0e]/50">
                            <p className="font-montserrat text-xs text-slate-300 leading-relaxed">
                              {faq.answer}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between">
                              <button
                                onClick={() => {
                                  setActiveTab('chat');
                                  handleSendMessage(`Question about: ${faq.question}`);
                                }}
                                className="text-[10px] font-mono font-bold text-[#0eb0a4] hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                💬 Ask more in Chat
                              </button>

                              <a
                                href={directWhatsAppUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-mono font-bold text-[#25D366] hover:underline flex items-center gap-1"
                              >
                                WhatsApp →
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* Footer Branding */}
          <div className="px-4 py-2 bg-[#080c0e] border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>SOLOMON ELIJAH (ELIJDEV)</span>
            <span className="text-[#0eb0a4]">24/7 ONLINE ASSISTANT</span>
          </div>
        </div>
      )}
    </>
  );
};
