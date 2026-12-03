import { store } from "@/data/store";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 py-10 pb-24 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {store.footer.note}
        </p>
        <p className="text-xs">
          {store.footer.copyright} · {store.footer.photosCredit}
        </p>
      </div>
    </footer>
  );
}
