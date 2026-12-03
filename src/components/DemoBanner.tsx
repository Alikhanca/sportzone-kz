import { store } from "@/data/store";

export default function DemoBanner() {
  return (
    <div className="border-b border-white/10 bg-surface px-4 py-1.5 text-center text-xs text-muted">
      <span className="mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" aria-hidden="true" />
      {store.demoBanner}
    </div>
  );
}
