export type Status = "in" | "few" | "out";
export type Category = "Jackets" | "Tops" | "Bottoms" | "Extras";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number; // BDT, demo prices
  image: string;
  status: Status;
  sizes: string[];
  note: string;
  isNew?: boolean;
  pos?: string; // crop focus when the photo is a full outfit shot
};

export const categories: Category[] = ["Jackets", "Tops", "Bottoms", "Extras"];

export const products: Product[] = [
  { slug: "washed-work-jacket-black", name: "Washed Work Jacket", category: "Jackets", price: 4850, image: "/products/c5.jpg", status: "few", sizes: ["M", "L", "XL"], note: "Boxy cropped work jacket in black canvas, sun-faded across the chest. Full zip, wide collar.", isNew: true },
  { slug: "canvas-work-jacket-tan", name: "Canvas Work Jacket", category: "Jackets", price: 4650, image: "/products/c6.jpg", status: "in", sizes: ["M", "L", "XL"], note: "Tan duck-canvas work jacket with a corduroy collar and quilted lining.", isNew: true },
  { slug: "leather-bomber-black", name: "Leather Bomber", category: "Jackets", price: 6200, image: "/products/c7.jpg", status: "in", sizes: ["M", "L", "XL"], note: "Black faux-leather bomber with a ribbed hem and cuffs. Structured and heavy.", isNew: true },
  { slug: "denim-bomber-light", name: "Denim Bomber", category: "Jackets", price: 4250, image: "/products/c8.jpg", status: "in", sizes: ["S", "M", "L", "XL"], note: "Light-wash denim bomber with dropped shoulders and a ribbed waistband.", isNew: true },
  { slug: "cropped-denim-jacket", name: "Cropped Denim Jacket", category: "Jackets", price: 3950, image: "/products/c4.jpg", status: "few", sizes: ["M", "L"], note: "Short, boxy denim jacket with a two-way zip and a wide collar." },
  { slug: "portrait-sweatshirt", name: "Portrait Sweatshirt", category: "Tops", price: 2650, image: "/products/c1.jpg", status: "out", sizes: ["M", "L", "XL"], note: "Heavyweight black crewneck with a full-colour portrait print." },
  { slug: "hooded-zip-jacket-grey", name: "Hooded Zip Jacket", category: "Jackets", price: 4450, image: "/brand/scene.jpg", pos: "62% 22%", status: "few", sizes: ["L", "XL"], note: "Washed grey zip jacket with an oversized hood and dropped shoulders.", isNew: true },
  { slug: "washed-black-wide-jeans", name: "Washed Black Wide Jeans", category: "Bottoms", price: 3450, image: "/brand/scene.jpg", pos: "58% 78%", status: "in", sizes: ["30", "32", "34"], note: "Faded black wide-leg jeans that stack at the ankle." },
  { slug: "chunky-wallet-chain", name: "Chunky Wallet Chain", category: "Extras", price: 950, image: "/brand/scene.jpg", pos: "60% 58%", status: "in", sizes: ["One size"], note: "Heavy silver-tone wallet chain, clip to clip. Pairs with anything wide." },
  { slug: "portrait-wide-pants", name: "Portrait Wide Pants", category: "Bottoms", price: 3150, image: "/products/c2.jpg", status: "in", sizes: ["30", "32", "34"], note: "Cream wide-leg trousers with a printed portrait on the leg." },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
export const statusLabel: Record<Status, string> = { in: "In stock", few: "Few left", out: "Sold out" };
