import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappUrl } from "@/data/site";

/** Floating WhatsApp icon button on every page. */
export function FloatingContact() {
  return (
    <a
        href={whatsappUrl("Hello Pramukh Spices, I have an enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex [view-transition-name:whatsapp-fab] size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_-8px_rgb(18_140_70/0.6)] transition hover:scale-105 hover:bg-[#1fbd5a] sm:bottom-6 sm:right-6 print:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
