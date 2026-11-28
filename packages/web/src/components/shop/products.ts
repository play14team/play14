// #play14 merchandise sold through Spreadshirt. Spreadshirt handles payment,
// sizing and shipping; this list only drives the showcase on /shop.
//
// To add a product: create the design on Spreadshirt, copy its share link,
// save 600x600 front (and back, if the product has one) previews in
// public/shop/, add an entry here and its `shop.products.<id>` name +
// description to all six message files.
//
// When a design changes, save the new photos under NEW file names: the image
// optimiser and browsers cache /_next/image by URL, so reusing a name keeps
// serving the old picture for hours.

export interface ShopProduct {
  /** Key under `shop.products` in the message files. */
  id: "tShirt" | "hoody" | "zipHoody" | "cap" | "beanie" | "socks" | "mug" | "blackMug" | "bottle"
  /** Spreadshirt share link (sprd.co short link). */
  url: string
  /** Leave `back` out for single-view products; the front/back switch is then hidden. */
  images: { front: string; back?: string }
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "tShirt",
    url: "https://sprd.co/5ILtvW9",
    images: { front: "/shop/t-shirt-black-front.png", back: "/shop/t-shirt-black-back.png" },
  },
  {
    id: "hoody",
    url: "https://sprd.co/62tEP4M",
    images: { front: "/shop/black-hoodie-front.png", back: "/shop/black-hoodie-back.png" },
  },
  {
    id: "zipHoody",
    url: "https://sprd.co/YtEboKw",
    images: { front: "/shop/black-zip-hoody-front.png", back: "/shop/black-zip-hoody-back.png" },
  },
  {
    id: "cap",
    url: "https://sprd.co/rslhn30",
    images: { front: "/shop/black-cap-front.png", back: "/shop/black-cap-back.png" },
  },
  {
    id: "beanie",
    url: "https://sprd.co/D53afLD",
    images: { front: "/shop/black-beanie-front.png" },
  },
  {
    id: "socks",
    url: "https://sprd.co/ojbX4qX",
    images: { front: "/shop/black-socks-front.png" },
  },
  // Panoramic mugs and bottle: Spreadshirt only previews these with the print
  // area unrolled beside the product, so the photos are rendered from that
  // preview — the logo wrapped onto the body, "y14" on the front, "#pla" on
  // the back.
  {
    id: "mug",
    url: "https://sprd.co/yju6khD",
    images: { front: "/shop/mug-wrap-white-front.png", back: "/shop/mug-wrap-white-back.png" },
  },
  {
    id: "blackMug",
    url: "https://sprd.co/Kr1JXvq",
    images: { front: "/shop/mug-wrap-black-front.png", back: "/shop/mug-wrap-black-back.png" },
  },
  {
    id: "bottle",
    url: "https://sprd.co/BEEuI66",
    images: {
      front: "/shop/bottle-silver-front.png",
      back: "/shop/bottle-silver-back.png",
    },
  },
]
