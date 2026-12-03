export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, если главное на фото не в центре кадра. */
  imagePosition?: string;
};

export const products: Product[] = [
  {
    id: "trail-pace",
    name: "Кроссовки для трейлраннинга Trail Pace",
    categoryId: "running",
    price: 34990,
    oldPrice: 39990,
    badge: "Хит",
    image: "/images/p-trail-shoes.jpg",
    imageAlt: "Лёгкий трикотажный кроссовок на лесной тропе",
  },
  {
    id: "match-pro",
    name: "Футбольный мяч Match Pro, размер 5",
    categoryId: "football",
    price: 12990,
    image: "/images/p-football.jpg",
    imageAlt: "Классический чёрно-белый футбольный мяч на газоне",
  },
  {
    id: "hex-dumbbells",
    name: "Гантели гексагональные, 2 × 10 кг",
    categoryId: "fitness",
    price: 27990,
    image: "/images/p-dumbbells.jpg",
    imageAlt: "Пара обрезиненных гексагональных гантелей",
  },
  {
    id: "boxing-gloves",
    name: "Боксёрские перчатки, 10 oz",
    categoryId: "martial-arts",
    price: 18490,
    badge: "Новинка",
    image: "/images/p-boxing-gloves.jpg",
    imageAlt: "Пара боксёрских перчаток на бетонном полу",
  },
  {
    id: "nordic-glide",
    name: "Беговые лыжи Nordic Glide с креплениями",
    categoryId: "winter",
    price: 64990,
    image: "/images/p-skis.jpg",
    imageAlt: "Носки беговых лыж в свежем снегу",
    imagePosition: "70% center",
  },
  {
    id: "trek-45",
    name: "Туристический рюкзак Trek 45 л",
    categoryId: "hiking",
    price: 42990,
    oldPrice: 49990,
    image: "/images/p-backpack.jpg",
    imageAlt: "Туристический рюкзак на камне у водопада",
    imagePosition: "75% center",
  },
  {
    id: "camp-tent",
    name: "Палатка-шатёр на 4 человека",
    categoryId: "hiking",
    price: 129990,
    image: "/images/p-tent.jpg",
    imageAlt: "Палатка-шатёр, освещённая изнутри, в ночном лесу",
    imagePosition: "40% center",
  },
  {
    id: "fitness-mat",
    name: "Коврик для фитнеса, 6 мм",
    categoryId: "fitness",
    price: 8990,
    image: "/images/p-fitness-mat.jpg",
    imageAlt: "Коврик для фитнеса с гирей и скакалкой на улице",
    imagePosition: "center 85%",
  },
];
