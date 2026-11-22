import { catalogLinks } from "@/data/site";

export const menuList = [
  {
    id: 1,
    name: "Главная",
    path: "/",
    isMegaMenu: false,
    isDropdown: false,
  },
  {
    id: 2,
    name: "Каталог",
    path: "#",
    isMegaMenu: false,
    isDropdown: catalogLinks.map(({ slug, title }) => ({
      id: slug,
      name: title,
      path: `/category/${slug}`,
    })),
  },
  {
    id: 3,
    name: "Другие проекты",
    path: "/project-archive",
    isMegaMenu: false,
    isDropdown: false,
  },
  {
    id: 4,
    name: "Контакты",
    path: "/contact",
    isMegaMenu: false,
    isDropdown: false,
  },
];
