import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

/**
 * Floating WhatsApp quick-contact action (desktop & tablet).
 */
export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CKBS on WhatsApp"
      className="fixed right-5 bottom-5 z-35 hidden sm:inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#105991] text-white shadow-[0_14px_30px_-6px_rgba(6,21,53,0.45)] ring-1 ring-[#18BDEB]/40 transition-all duration-300 hover:-translate-y-1 hover:bg-[#18BDEB] hover:text-[#061535]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
