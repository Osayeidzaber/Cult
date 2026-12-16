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
  fit: [string, string][]; // measurements in inches, as posted
  note: string;
  isNew?: boolean;
  pos?: string; // crop focus when the photo is a full outfit shot
};

export const categories: Category[] = ["Jackets", "Tops", "Bottoms", "Extras"];

// Real pieces and prices from @enterthe_cult. Each post is one item, measured in inches.
export const products: Product[] = [
  { slug: "boxy-denim-jacket", name: "Oversized Boxy Fit Denim Jacket", category: "Jackets", price: 799, image: "/products/c8.jpg", status: "in", sizes: ["One size"], fit: [["Chest", "42–48 can wear"], ["Length", "25.5"]], note: "Light-wash denim with dropped shoulders. Boxy, roomy, wears oversized.", isNew: true },
  { slug: "boxy-leather-jacket", name: "Boxy Fit Leather Jacket", category: "Jackets", price: 1799, image: "/products/c7.jpg", status: "in", sizes: ["One size"], fit: [["Chest", "42–44"], ["Length", "25–26"]], note: "Artificial leather, heavy and structured, with a ribbed hem and cuffs.", isNew: true },
  { slug: "canvas-work-jacket", name: "Canvas Work Jacket", category: "Jackets", price: 1299, image: "/products/c6.jpg", status: "in", sizes: ["One size"], fit: [["Chest", "46"], ["Length", "26"], ["Sleeve", "23"]], note: "Tan duck canvas with a corduroy collar and quilted lining.", isNew: true },
  { slug: "washed-work-jacket", name: "Sun-Faded Work Jacket", category: "Jackets", price: 1199, image: "/products/c5.jpg", status: "in", sizes: ["One size"], fit: [["Chest", "48"], ["Length", "25"], ["Sleeve", "22"]], note: "Black canvas, faded across the chest. Full zip, wide collar.", isNew: true },
  { slug: "vintage-cropped-denim", name: "Vintage Washed Cropped Denim Jacket", category: "Jackets", price: 999, image: "/products/c4.jpg", status: "out", sizes: ["One size"], fit: [["Chest", "46–50"], ["Length", "24–25"], ["Sleeve", "21–23"]], note: "Washed blue, cropped and wide. Gone to someone in the cult." },
  { slug: "oversized-sweatshirt", name: "Oversized Sweatshirt", category: "Tops", price: 499, image: "/products/c1.jpg", status: "out", sizes: ["One size"], fit: [["Chest", "up to 50"], ["Length", "26"]], note: "Heavy black crewneck with a full-colour print. The one that went viral." },
  { slug: "shabnur-baggy-jeans", name: "Shabnur Baggy Jeans", category: "Bottoms", price: 499, image: "/products/c2.jpg", status: "out", sizes: ["One size"], fit: [["Waist", "28"], ["Length", "40"], ["Leg open", "22"]], note: "Cream wide-leg with a printed portrait down the leg." },
  { slug: "hooded-zip-jacket", name: "Hooded Zip Jacket", category: "Jackets", price: 1099, image: "/brand/scene.jpg", pos: "62% 22%", status: "in", sizes: ["One size"], fit: [["Chest", "46"], ["Length", "27"]], note: "Washed grey, oversized hood, dropped shoulders.", isNew: true },
  { slug: "washed-black-wide-jeans", name: "Washed Black Wide Jeans", category: "Bottoms", price: 899, image: "/brand/scene.jpg", pos: "58% 78%", status: "in", sizes: ["One size"], fit: [["Waist", "30"], ["Length", "41"], ["Leg open", "21"]], note: "Faded black wide-leg that stacks at the ankle." },
  { slug: "chunky-wallet-chain", name: "Chunky Wallet Chain", category: "Extras", price: 399, image: "/brand/scene.jpg", pos: "60% 58%", status: "in", sizes: ["One size"], fit: [["Length", "24"]], note: "Heavy silver-tone chain, clip to clip." },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
export const statusLabel: Record<Status, string> = { in: "Available", few: "On hold", out: "Sold" };
