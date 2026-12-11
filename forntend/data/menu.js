export const otherPageLinks = [
  { href: "/catalog", name: "Catalogues" },
  // { href: "/events", name: "Events" },
  // { href: "/FAQs", name: "FAQs" },
  // { href: "/term-of-use", name: "Terms Of Use" },
  // { href: "/customer-feedback", name: "Customer Feedbacks" },
];

export const productNavigation = {
  heading: "Product Categories",
  allProducts: {
    name: "All Products",
    href: "/products",
  },
  ranges: [
    {
      name: "PVC HPL",
      href: "/products/product-type/pvc-hpl",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/pvc-hpl/category/abstract" },
        { name: "Solid", href: "/products/product-type/pvc-hpl/category/solid" },
        { name: "Stone", href: "/products/product-type/pvc-hpl/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/pvc-hpl/category/woodgrain" },
      ],
    },
    {
      name: "Decorative HPL",
      href: "/products/product-type/decorative-hpl",
      categoryLinks: [
        {
          name: "Design Master",
          href: "/products/product-type/decorative-hpl/category/design-master",
          subCategoryLinks: [
            { name: "Foil", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/foil" },
            { name: "Solid", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/solid" },
            { name: "Solid Textured", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/solid-textured" },
            { name: "Stone", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/stone" },
            { name: "Woodgrain", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/woodgrain" },
            { name: "Woodgrain Textured", href: "/products/product-type/decorative-hpl/category/design-master/sub-category/woodgrain-textured" },
          ],
        },
        {
          name: "Ambience",
          href: "/products/product-type/decorative-hpl/category/ambience",
          subCategoryLinks: [
            { name: "Abstract", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/abstract" },
            { name: "Solid", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/solid" },
            { name: "Solid Textured", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/solid-textured" },
            { name: "Stone", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/stone" },
            { name: "Woodgrain", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/woodgrain" },
            { name: "Woodgrain Textured", href: "/products/product-type/decorative-hpl/category/ambience/sub-category/woodgrain-textured" },
          ],
        },
      ],
    },
    {
      name: "Acrylic HPL",
      href: "/products/product-type/acrylic-hpl",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/acrylic-hpl/category/abstract" },
        { name: "Solid", href: "/products/product-type/acrylic-hpl/category/solid" },
        { name: "Stone", href: "/products/product-type/acrylic-hpl/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/acrylic-hpl/category/woodgrain" },
      ],
    },
    {
      name: "Edgeband",
      href: "/products/product-type/edgeband",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/edgeband/category/abstract" },
        { name: "Solid", href: "/products/product-type/edgeband/category/solid" },
        { name: "Stone", href: "/products/product-type/edgeband/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/edgeband/category/woodgrain" },
      ],
    },
    {
      name: "MDF Boards",
      href: "/products/product-type/mdf-boards",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/mdf-boards/category/abstract" },
        { name: "Solid", href: "/products/product-type/mdf-boards/category/solid" },
        { name: "Stone", href: "/products/product-type/mdf-boards/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/mdf-boards/category/woodgrain" },
      ],
    },
    {
      name: "Acoustic Panels",
      href: "/products/product-type/acoustic-panels",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/acoustic-panels/category/abstract" },
        { name: "Solid", href: "/products/product-type/acoustic-panels/category/solid" },
        { name: "Stone", href: "/products/product-type/acoustic-panels/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/acoustic-panels/category/woodgrain" },
      ],
    },
    {
      name: "Matteva",
      href: "/products/product-type/matteva",
      categoryLinks: [
        { name: "Abstract", href: "/products/product-type/matteva/category/abstract" },
        { name: "Solid", href: "/products/product-type/matteva/category/solid" },
        { name: "Stone", href: "/products/product-type/matteva/category/stone" },
        { name: "Woodgrain", href: "/products/product-type/matteva/category/woodgrain" },
      ],
    },
  ],
  bestSeller: {
    heading: "Best seller",
    title: "Shop our top picks",
    description: "Reserved for special occasions",
    buttonText: "Shop Now",
    href: "/shop-collection",
    image: "/images/collections/cls-header.jpg",
    imageAlt: "Best-selling skydecor collections",
  },
};
