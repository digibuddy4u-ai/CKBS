import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, Mail, MessageCircle, Send } from 'lucide-react';
import { faqsData } from '../../data/faqs';
import { siteConfig } from '../../config/siteConfig';
const cn = (...classes) => classes.filter(Boolean).join(' ');

function getDubaiTimeString() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dubai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '10:00';
  }
}

export default function FAQ() {
  const sectionRef = useRef(null);
  const threadRef = useRef(null);
  const msgRefs = useRef({});
  const typingTimerRef = useRef(null);
  const autoTriggeredRef = useRef(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [dubaiTime, setDubaiTime] = useState(getDubaiTimeString);
  const [askedIds, setAskedIds] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [openCategory, setOpenCategory] = useState(
    () => faqsData[0]?.category || 'Bookkeeping & Backlog'
  );
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'greeting',
      sender: 'bot',
      text: 'Hello. Pick a question and I will answer it here.',
    },
  ]);

  // Keep live Dubai time updated every 30s
  useEffect(() => {
    const id = setInterval(() => {
      setDubaiTime(getDubaiTimeString());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  // Cleanup typing timer on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const scrollThreadToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      const el = threadRef.current;
      if (!el) return;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    });
  }, []);

  const scrollThreadToQuestion = useCallback((faqId) => {
    requestAnimationFrame(() => {
      const container = threadRef.current;
      const target = msgRefs.current[`q-${faqId}`];
      if (!container || !target) return;
      const top = Math.max(0, target.offsetTop - container.offsetTop - 16);
      container.scrollTo({ top, behavior: 'smooth' });
    });
  }, []);

  const askFaq = useCallback(
    (faq) => {
      setActiveId(faq.id);
      if (faq.category) {
        setOpenCategory(faq.category);
      }

      // If already asked, just highlight and scroll to the existing pair
      if (askedIds.includes(faq.id)) {
        scrollThreadToQuestion(faq.id);
        return;
      }

      const timestamp = getDubaiTimeString();
      setAskedIds((prev) => (prev.includes(faq.id) ? prev : [...prev, faq.id]));
      setMessages((prev) => [
        ...prev,
        {
          id: `q-${faq.id}`,
          faqId: faq.id,
          sender: 'user',
          text: faq.question,
          time: timestamp,
        },
      ]);
      setIsTyping(true);
      scrollThreadToBottom();

      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${faq.id}`,
            faqId: faq.id,
            sender: 'bot',
            text: faq.answer,
          },
        ]);
        scrollThreadToBottom();
      }, 360);
    },
    [askedIds, scrollThreadToBottom, scrollThreadToQuestion]
  );

  // Auto-trigger Question 01 when section enters viewport
  useEffect(() => {
    if (isInView && !autoTriggeredRef.current && askedIds.length === 0) {
      autoTriggeredRef.current = true;
      const timer = setTimeout(() => {
        askFaq(faqsData[0]);
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [isInView, askedIds.length, askFaq]);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const timestamp = getDubaiTimeString();
    const customId = `custom-${Date.now()}`;
    setInputValue('');
    setMessages((prev) => [
      ...prev,
      {
        id: `q-${customId}`,
        sender: 'user',
        text: trimmed,
        time: timestamp,
      },
    ]);
    setIsTyping(true);
    scrollThreadToBottom();

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${customId}`,
          sender: 'bot',
          text: 'Ask an accountant on WhatsApp or by email, Mon to Sat, 10:00 am to 7:00 pm.',
          customQuestion: trimmed,
        },
      ]);
      scrollThreadToBottom();
    }, 360);
  };

  // Group FAQs by category for compact, foldable dropdown sections
  const groupedCategories = useMemo(() => {
    const map = new Map();
    for (const item of faqsData) {
      const cat = item.category || 'General';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(item);
    }
    return Array.from(map.entries()).map(([name, items]) => ({ name, items }));
  }, []);

  // Up to 2 remaining unasked questions shown as follow-up pills below the latest answer
  const suggestedFaqs = useMemo(() => {
    return faqsData.filter((item) => !askedIds.includes(item.id)).slice(0, 2);
  }, [askedIds]);

  const latestBotIndex = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].sender === 'bot') return i;
    }
    return -1;
  }, [messages]);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative bg-white py-20 lg:py-28 border-t border-[#E6EEF8]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Heading & Numbered Questions */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#061535] mb-6">
              What companies ask us.
            </h2>

            <div className="space-y-3">
              {groupedCategories.map((group) => {
                const isGroupOpen = openCategory === group.name;
                const hasActive = group.items.some((item) => item.id === activeId);

                return (
                  <div
                    key={group.name}
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-colors duration-250',
                      isGroupOpen || hasActive
                        ? 'border-[#CBE2F6] bg-white shadow-[0_10px_28px_-18px_rgba(16,89,145,0.28)]'
                        : 'border-[#E6EEF8] bg-[#FAFCFF] hover:border-[#CBE2F6]'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCategory(isGroupOpen ? null : group.name)}
                      aria-expanded={isGroupOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F4F8FC] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[14px] font-bold text-[#061535]">
                          {group.name}
                        </span>
                        <span className="rounded-full bg-[#EAF4FC] px-2 py-0.5 text-[11px] font-bold text-[#105991]">
                          {group.items.length}
                        </span>
                      </div>

                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-[#105991] transition-transform duration-250',
                          isGroupOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isGroupOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[#E6EEF8]"
                        >
                          <div className="divide-y divide-[#E6EEF8] px-2 py-1">
                            {group.items.map((faq) => {
                              const isAsked = askedIds.includes(faq.id);
                              const isActive = activeId === faq.id;

                              return (
                                <button
                                  key={faq.id}
                                  type="button"
                                  onClick={() => askFaq(faq)}
                                  data-asked={isAsked}
                                  data-active={isActive}
                                  className={cn(
                                    'group relative flex w-full items-center gap-3 px-2.5 py-3 text-left transition-all duration-250 cursor-pointer',
                                    isActive
                                      ? 'bg-[#EAF4FC] rounded-xl my-0.5'
                                      : 'hover:bg-[#F5F9FE] rounded-xl'
                                  )}
                                >
                                  {isActive && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#105991]"
                                    />
                                  )}

                                  <span
                                    className={cn(
                                      'flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold transition-colors duration-250',
                                      isAsked
                                        ? 'bg-[#105991] text-white'
                                        : 'border border-[#D5E2F0] bg-white text-[#64748B] group-hover:border-[#105991]/50 group-hover:text-[#105991]'
                                    )}
                                  >
                                    {isAsked ? (
                                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                                    ) : (
                                      faq.number
                                    )}
                                  </span>

                                  <span
                                    className={cn(
                                      'flex-1 text-[13.5px] sm:text-[14px] leading-snug transition-colors',
                                      isActive
                                        ? 'font-semibold text-[#061535]'
                                        : isAsked
                                        ? 'font-medium text-[#1E293B]'
                                        : 'font-normal text-[#475569] group-hover:text-[#061535]'
                                    )}
                                  >
                                    {faq.question}
                                  </span>

                                  {isActive && (
                                    <span
                                      aria-hidden="true"
                                      className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#105991] text-white shadow-sm"
                                    >
                                      <Send className="h-3 w-3 -translate-x-[0.5px]" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: "Ask an accountant" Interactive Chat Card */}
          <div className="lg:col-span-7">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-[0_24px_60px_-24px_rgba(6,21,53,0.16)]">
              {/* Chat Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[#E6EEF8] bg-white px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CBE2F6] bg-[#EAF4FC] text-[11px] font-extrabold tracking-tight text-[#105991]">
                    CKBS
                    <span
                      aria-hidden="true"
                      className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-[#10B981] ring-2 ring-white"
                    />
                  </div>
                  <div>
                    <p className="text-[14.5px] font-bold leading-tight text-[#061535]">
                      Ask an accountant
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#64748B]">
                      Office open now · {dubaiTime} in Dubai
                    </p>
                  </div>
                </div>

                {/* Header Contact Icons (WhatsApp & Email) */}
                <div className="flex items-center gap-2">
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp us"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2EAF4] bg-white text-[#475569] transition-colors hover:border-[#105991]/40 hover:bg-[#EAF4FC] hover:text-[#105991]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    aria-label={`Email ${siteConfig.contact.email}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2EAF4] bg-white text-[#475569] transition-colors hover:border-[#105991]/40 hover:bg-[#EAF4FC] hover:text-[#105991]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Scrollable Chat Thread */}
              <div
                ref={threadRef}
                className="h-[410px] sm:h-[440px] overflow-y-auto bg-[#FAFCFF] px-4 sm:px-5 py-5 space-y-4 scroll-smooth"
              >
                {/* Date Divider */}
                <div className="flex justify-center">
                  <span className="rounded-full bg-[#EDF3FA] px-3 py-1 text-[10px] font-semibold tracking-widest text-[#64748B] uppercase">
                    TODAY
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {messages.map((msg, idx) => {
                    if (msg.sender === 'user') {
                      return (
                        <motion.div
                          key={msg.id}
                          ref={(el) => {
                            if (el) msgRefs.current[msg.id] = el;
                          }}
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.22 }}
                          className="flex flex-col items-end"
                        >
                          <div className="max-w-[85%] sm:max-w-[78%] rounded-2xl rounded-br-sm bg-[#105991] px-4 py-2.5 text-[13.5px] leading-relaxed text-white shadow-sm">
                            {msg.text}
                          </div>
                          {msg.time && (
                            <span className="mt-1 pr-1 text-[10.5px] text-[#94A3B8]">
                              {msg.time}
                            </span>
                          )}
                        </motion.div>
                      );
                    }

                    const showPills =
                      !isTyping &&
                      idx === latestBotIndex &&
                      suggestedFaqs.length > 0 &&
                      !msg.customQuestion;

                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24 }}
                        className="flex items-start gap-2.5"
                      >
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBE2F6] bg-[#EAF4FC] text-[8.5px] font-extrabold text-[#105991]">
                          CKBS
                        </div>

                        <div className="flex max-w-[88%] sm:max-w-[82%] flex-col items-start gap-2.5">
                          <div className="rounded-2xl rounded-bl-sm border border-[#E2EAF4] bg-white px-4 py-3 text-[13.5px] leading-relaxed text-[#1E293B] shadow-[0_4px_14px_-6px_rgba(6,21,53,0.08)]">
                            <p>{msg.text}</p>

                            {msg.customQuestion && (
                              <div className="mt-3 flex flex-wrap items-center gap-2">
                                <a
                                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                                    `Hello CKBS, I have a question about bookkeeping services.\n\n${msg.customQuestion}`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#105991] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#0B4674]"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  WhatsApp us
                                </a>
                                <a
                                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                                    'Bookkeeping Question — CKBS'
                                  )}&body=${encodeURIComponent(msg.customQuestion)}`}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE2F6] bg-[#F4F8FC] px-3.5 py-1.5 text-[12px] font-semibold text-[#105991] transition-colors hover:bg-[#EAF4FC]"
                                >
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  {siteConfig.contact.email}
                                </a>
                              </div>
                            )}
                          </div>

                          {/* Suggested Follow-up Question Pills */}
                          {showPills && (
                            <div className="flex flex-col items-start gap-1.5 pt-0.5">
                              {suggestedFaqs.map((nextFaq) => (
                                <button
                                  key={nextFaq.id}
                                  type="button"
                                  onClick={() => askFaq(nextFaq)}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE2F6] bg-white px-3.5 py-1.5 text-left text-[12.5px] font-medium text-[#105991] shadow-[0_2px_8px_-4px_rgba(6,21,53,0.1)] transition-all hover:border-[#105991]/50 hover:bg-[#EAF4FC] cursor-pointer"
                                >
                                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  <span>{nextFaq.question}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start gap-2.5">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBE2F6] bg-[#EAF4FC] text-[8.5px] font-extrabold text-[#105991]">
                      CKBS
                    </div>
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#E2EAF4] bg-white px-4 py-3 shadow-[0_4px_14px_-6px_rgba(6,21,53,0.08)]">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#105991]/60 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#105991]/60 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#105991]/60" />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Input Bar */}
              <form
                onSubmit={handleCustomSubmit}
                className="flex items-center gap-2.5 border-t border-[#E6EEF8] bg-white px-4 py-3"
              >
                <input
                  type="text"
                  maxLength={300}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your own question"
                  aria-label="Type your own question"
                  className="flex-1 rounded-full border border-[#DCE6F2] bg-[#F4F8FC] px-4 py-2.5 text-[13.5px] text-[#061535] placeholder:text-[#94A3B8] focus:border-[#105991] focus:bg-white focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  aria-label="Send question"
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all',
                    inputValue.trim()
                      ? 'bg-[#105991] text-white hover:bg-[#0B4674] cursor-pointer shadow-sm'
                      : 'bg-[#EAF4FC] text-[#105991]/45 cursor-not-allowed'
                  )}
                >
                  <Send className="h-4 w-4 -translate-x-[0.5px]" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
