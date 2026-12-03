export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const categories: Category[] = [
  {
    id: "running",
    name: "Бег",
    description: "Кроссовки, одежда, часы",
    image: "/images/cat-running.jpg",
    imageAlt: "Бегун на пустой дороге на фоне гор",
  },
  {
    id: "football",
    name: "Футбол",
    description: "Мячи, бутсы, форма",
    image: "/images/cat-football.jpg",
    imageAlt: "Мяч летит в сетку футбольных ворот",
  },
  {
    id: "fitness",
    name: "Фитнес",
    description: "Гантели, коврики, резинки",
    image: "/images/cat-fitness.jpg",
    imageAlt: "Спортсмен тренируется с гантелями в зале",
  },
  {
    id: "martial-arts",
    name: "Единоборства",
    description: "Перчатки, бинты, защита",
    image: "/images/cat-martial-arts.jpg",
    imageAlt: "Боксёр в перчатках наносит прямой удар",
  },
  {
    id: "winter",
    name: "Зимний спорт",
    description: "Лыжи, сноуборды, термобельё",
    image: "/images/cat-winter.jpg",
    imageAlt: "Заснеженный горнолыжный склон",
  },
  {
    id: "hiking",
    name: "Туризм",
    description: "Рюкзаки, палатки, треккинг",
    image: "/images/cat-hiking.jpg",
    imageAlt: "Турист с рюкзаком на вершине горы на закате",
  },
];
