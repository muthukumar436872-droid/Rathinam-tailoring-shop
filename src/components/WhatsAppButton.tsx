import { MessageCircle } from 'lucide-react';
import { SHOP, waLink } from '@/config';

export default function WhatsAppButton() {
  return (
    <a
      href={waLink("Hello New Tailoring! I'd like to know more about your services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
    >
      <MessageCircle size={26} className="fill-white/20" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[8rem] group-hover:pr-1">
        Chat
      </span>
    </a>
  );
}
