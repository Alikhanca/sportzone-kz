import Image from "next/image";
import { categories } from "@/data/categories";
import { store } from "@/data/store";
import SectionHeading from "@/components/SectionHeading";

export default function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="categories-title"
          title={store.sections.categories.title}
          subtitle={store.sections.categories.subtitle}
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <li key={category.id}>
              <a
                href="#products"
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 transition duration-300 hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-base font-semibold text-white transition-colors group-hover:text-accent">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/70">{category.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
