import Image from "next/image";
import type { Product } from "@/data/products";
import { store, whatsappLink } from "@/data/store";
import { formatPrice } from "@/lib/formatPrice";
import { WhatsAppIcon } from "@/components/icons";

type ProductCardProps = {
  product: Product;
  categoryName?: string;
};

export default function ProductCard({ product, categoryName }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-accent/60 motion-reduce:hover:translate-y-0">
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-black">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {categoryName && <p className="text-xs tracking-wide text-muted uppercase">{categoryName}</p>}
        <h3 className="mt-1 font-semibold leading-snug text-foreground">{product.name}</h3>

        <div className="mt-auto pt-4">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-xl font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-muted line-through">
                <span className="sr-only">{store.sections.products.oldPriceLabel} </span>
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </p>

          <a
            href={whatsappLink(store.productInquiryMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-black"
          >
            <WhatsAppIcon className="size-4" />
            {store.sections.products.inquiryLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
