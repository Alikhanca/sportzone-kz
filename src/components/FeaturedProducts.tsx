import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { store } from "@/data/store";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

export default function FeaturedProducts() {
  return (
    <section id="products" aria-labelledby="products-title" className="scroll-mt-20 border-t border-white/5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="products-title"
          title={store.sections.products.title}
          subtitle={store.sections.products.subtitle}
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} categoryName={categoryNames.get(product.categoryId)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
