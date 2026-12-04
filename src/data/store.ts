/**
 * Все тексты, контакты и ссылки магазина.
 * Чтобы переделать сайт под другого клиента, меняйте этот файл,
 * а также data/categories.ts и data/products.ts.
 * Акцентный цвет — переменная --accent в src/app/globals.css.
 */

const whatsappNumber = "70000000000"; // заведомо нерабочий номер (код 000 не выдаётся), только цифры

export function whatsappLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const store = {
  name: "SportZone",
  nameAccent: "KZ",
  fullName: "SportZone KZ",

  meta: {
    title: "SportZone KZ — спорттовары в Алматы",
    description:
      "Экипировка для бега, футбола, фитнеса, единоборств, зимнего спорта и туризма. Демонстрационный сайт.",
    locale: "ru_KZ",
    ogImage: {
      src: "/images/hero.jpg",
      width: 1200,
      height: 1195,
      alt: "SportZone KZ — бегун на утренней пробежке в парке",
    },
  },

  demoBanner: "Демо-сайт: товары, цены, контакты и условия вымышлены",

  nav: [
    { label: "Категории", href: "#categories" },
    { label: "Товары", href: "#products" },
    { label: "Контакты", href: "#contact" },
  ],

  header: {
    ctaLabel: "WhatsApp",
    menuOpenLabel: "Открыть меню",
    menuCloseLabel: "Закрыть меню",
    mainNavLabel: "Основная навигация",
    mobileNavLabel: "Мобильная навигация",
  },

  hero: {
    eyebrow: "Спорттовары в Алматы",
    title: "Экипировка, которая не подведёт",
    subtitle:
      "Бег, футбол, фитнес, единоборства, зимний спорт и туризм. Подберём снаряжение под ваши задачи и бюджет.",
    primaryCta: { label: "Смотреть товары", href: "#products" },
    secondaryCta: { label: "Связаться", href: "#contact" },
    image: {
      src: "/images/hero.jpg",
      alt: "Бегун на утренней пробежке в парке",
    },
  },

  sections: {
    categories: {
      title: "Категории",
      subtitle: "Всё для тренировок, матчей и путешествий",
    },
    products: {
      title: "Популярные товары",
      subtitle: "Наличие и размеры уточняйте в WhatsApp",
      inquiryLabel: "Узнать о наличии",
      oldPriceLabel: "Старая цена:",
    },
    contact: {
      title: "Контакты",
      subtitle:
        "Поможем с размером и ответим на вопросы в мессенджере.",
    },
  },

  contact: {
    phoneDisplay: "+7 (000) 000-00-00 (пример)",
    phoneHref: "tel:+70000000000",
    address: "г. Алматы, ул. Примерная, 1 (пример)",
    hours: "Ежедневно с 10:00 до 21:00 (пример)",
    whatsappLabel: "Написать в WhatsApp",
    whatsappUrl: whatsappLink(
      "Здравствуйте! Хочу проконсультироваться по товарам SportZone KZ.",
    ),
    labels: {
      phone: "Телефон",
      address: "Адрес",
      hours: "Режим работы",
    },
  },

  productInquiryMessage: (productName: string) =>
    `Здравствуйте! Интересует товар: ${productName}. Есть в наличии?`,

  floatingWhatsappLabel: "Написать в WhatsApp",

  footer: {
    note: "Демонстрационный сайт",
    copyright: "© 2026 SportZone KZ",
    photosCredit: "Фото: Unsplash",
  },
} as const;
