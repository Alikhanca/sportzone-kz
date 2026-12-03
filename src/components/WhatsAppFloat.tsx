import { store } from "@/data/store";
import { WhatsAppIcon } from "@/components/icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={store.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={store.floatingWhatsappLabel}
      className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-accent text-black shadow-lg shadow-black/50 transition hover:scale-105 hover:brightness-110 md:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
