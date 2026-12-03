import { store } from "@/data/store";

export default function Logo() {
  return (
    <a
      href="#top"
      className="text-lg font-extrabold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {store.name}
      <span className="ml-1 text-accent">{store.nameAccent}</span>
    </a>
  );
}
