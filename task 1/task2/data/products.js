export let products = [
  {
    id: 1,
    name: "IPhone 13",
    description:
      "The iPhone 13 is a from Apple, featuring a sleek design, powerful A15 Bionic chip, and advanced camera capabilities.",
    price: 799,
    category: "Electronics",
    instock: true,
  },
  {
    id: 2,
    name: "Samsung Galaxy S21",
    description:
      "The Samsung Galaxy S21 is a flagship smartphone with a stunning display, high-performance processor, and versatile camera system.",
    price: 699,
    category: "Electronics",
    instock: true,
  },
  {
    id: 3,
    name: "MacBook Pro",
    description:
      "The MacBook Pro is a powerful laptop designed for professionals, featuring a Retina display, fast processor, and excellent performance.",
    price: 1299,
    category: "Electronics",
    instock: false,
  },
  {
    id: 4,
    name: "Wireless Mouse",
    description:
      "The Wireless Mouse is a sleek and ergonomic mouse designed for comfortable use, featuring a reliable connection and precise tracking.",
    price: 650,
    category: "Accessories",
    instock: true,
  },
  {
    id: 5,
    name: "Bluetooth Headphones",
    description:
      "The Bluetooth Headphones offer high-quality sound, wireless convenience, and a comfortable fit for an immersive audio experience.",
    price: 150,
    category: "Accessories",
    instock: true,
  },
];

export const setProducts = (newProducts) => {
  products = newProducts;
};
