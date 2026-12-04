import type { DemoProduct } from "./food-demo";

export const foodPhotos: Record<DemoProduct["art"], { src: string; alt: string; title: string; author: string; source: string; license: string; licenseUrl: string }> = {
  loaf: {
    src: "/images/food/sourdough.webp", alt: "Flour-dusted sourdough loaf on a wooden board", title: "Sourdough bread",
    author: "Anasuyas", source: "https://commons.wikimedia.org/wiki/File:Sourdough_bread.jpg",
    license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  bun: {
    src: "/images/food/cinnamon-buns.webp", alt: "Fresh cinnamon rolls with creamy icing", title: "Homemade Cinnamon rolls 03",
    author: "Pannet", source: "https://commons.wikimedia.org/wiki/File:Homemade_Cinnamon_rolls_03.jpg",
    license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  },
  cookie: {
    src: "/images/food/cookies.webp", alt: "Chocolate chunk cookies on a wooden cutting board", title: "Chocolate chip cookies on cutting board",
    author: "Mshuang2", source: "https://commons.wikimedia.org/wiki/File:Chocolate_chip_cookies_on_cutting_board.jpg",
    license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  }
};
