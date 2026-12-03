import { store } from "@/data/store";
import SectionHeading from "@/components/SectionHeading";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function Contact() {
  const { contact } = store;

  const details = [
    {
      label: contact.labels.phone,
      value: contact.phoneDisplay,
      href: contact.phoneHref,
      Icon: PhoneIcon,
    },
    { label: contact.labels.address, value: contact.address, Icon: MapPinIcon },
    { label: contact.labels.hours, value: contact.hours, Icon: ClockIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-white/5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="contact-title" title={store.sections.contact.title} subtitle={store.sections.contact.subtitle} />

        <div className="grid gap-4 lg:grid-cols-2">
          <ul className="divide-y divide-white/10 rounded-2xl bg-surface px-5 ring-1 ring-white/10 sm:px-6">
            {details.map(({ label, value, href, Icon }) => (
              <li key={label} className="flex items-start gap-4 py-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-accent">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs tracking-wide text-muted uppercase">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block font-medium text-foreground transition-colors hover:text-accent">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-center gap-3 rounded-2xl bg-surface p-5 ring-1 ring-white/10 sm:p-8">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-base font-semibold text-black transition hover:brightness-110"
            >
              <WhatsAppIcon className="size-5" />
              {contact.whatsappLabel}
            </a>
            <a
              href={contact.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-base font-semibold text-foreground transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <MapPinIcon className="size-5" />
              {contact.twoGisLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
