import Image from "next/image";
import { store } from "@/data/store";
import { ArrowRightIcon } from "@/components/icons";

export default function Hero() {
  const { hero } = store;

  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[50%_60%]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/75 to-background/40 md:bg-gradient-to-r md:from-background md:via-background/80 md:to-background/20"
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-4 pt-24 pb-14 sm:px-6 md:min-h-[640px] md:justify-center md:pb-24">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">{hero.subtitle}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={hero.primaryCta.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition hover:brightness-110"
          >
            {hero.primaryCta.label}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-white/40 hover:bg-white/5"
          >
            {hero.secondaryCta.label}
          </a>
        </div>

        <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-xl font-bold text-foreground sm:text-2xl">{stat.value}</dd>
              <dd className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
