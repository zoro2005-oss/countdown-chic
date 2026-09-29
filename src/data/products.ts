import collectionA from "@/assets/product-collection-a.jpg";
import collectionB from "@/assets/product-collection-b.jpg";
import partyPack from "@/assets/party-pack.jpg";

export const categories = [
  "Tout",
  "Décoration",
  "Tenues de soirée",
  "Cadeaux",
  "Repas & boissons",
  "Feux d'artifice",
] as const;

export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Tout">;
  price: number;
  oldPrice?: number;
  image: string;
  imagePosition: string;
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  { id: "coffret-minuit", name: "Coffret Minuit", category: "Cadeaux", price: 28500, oldPrice: 34000, image: collectionA, imagePosition: "67% 44%", description: "Un coffret noir et or prêt à offrir, garni de douceurs et d’accessoires de fête.", featured: true },
  { id: "duo-champagne", name: "Duo de flûtes Éclat", category: "Décoration", price: 18000, image: collectionA, imagePosition: "45% 36%", description: "Deux flûtes élancées pour porter le toast de minuit avec élégance." },
  { id: "seau-dore", name: "Seau à glace doré", category: "Décoration", price: 22000, image: collectionA, imagePosition: "10% 22%", description: "Une pièce lumineuse qui garde vos bouteilles fraîches toute la soirée." },
  { id: "boule-disco", name: "Boule à facettes Royale", category: "Décoration", price: 26500, oldPrice: 32000, image: collectionB, imagePosition: "63% 34%", description: "Des éclats mouvants pour transformer le salon en piste de danse.", featured: true },
  { id: "robe-nocturne", name: "Robe Nocturne", category: "Tenues de soirée", price: 68000, image: collectionB, imagePosition: "23% 32%", description: "Une robe noire à sequins, coupe fluide et reflets subtils pour le réveillon." },
  { id: "sandales-lumiere", name: "Sandales Lumière", category: "Tenues de soirée", price: 42000, image: collectionB, imagePosition: "15% 82%", description: "Des sandales dorées à talon fin, pensées pour danser jusqu’à l’aube." },
  { id: "noeud-or", name: "Nœud papillon Or", category: "Tenues de soirée", price: 9500, image: collectionB, imagePosition: "67% 82%", description: "La touche finale d’une tenue de soirée nette et festive." },
  { id: "parfum-2027", name: "Parfum Première Nuit", category: "Cadeaux", price: 39500, image: collectionB, imagePosition: "72% 62%", description: "Une fragrance chaude et ambrée présentée dans un écrin noir satiné." },
  { id: "bulles-prestige", name: "Bulles Prestige", category: "Repas & boissons", price: 24500, oldPrice: 29000, image: collectionA, imagePosition: "14% 16%", description: "Une bouteille pétillante sans alcool et deux flûtes pour célébrer ensemble.", featured: true },
  { id: "plateau-douceurs", name: "Plateau Douceurs de Minuit", category: "Repas & boissons", price: 32000, image: partyPack, imagePosition: "44% 64%", description: "Un assortiment généreux de petits fours salés et de douceurs fines." },
  { id: "table-six", name: "Table de fête pour six", category: "Repas & boissons", price: 89000, image: partyPack, imagePosition: "55% 58%", description: "Une sélection complète pour six convives, livrée prête à dresser." },
  { id: "fontaine-etincelles", name: "Fontaines Étincelles", category: "Feux d'artifice", price: 12500, image: collectionB, imagePosition: "92% 22%", description: "Six fontaines lumineuses à utiliser exclusivement en extérieur selon les consignes." },
  { id: "cierges-magiques", name: "Cierges Magiques", category: "Feux d'artifice", price: 4500, image: collectionB, imagePosition: "90% 22%", description: "Douze cierges scintillants pour illuminer les photos de minuit." },
  { id: "kit-table-or", name: "Kit Table Or & Noir", category: "Décoration", price: 19500, image: partyPack, imagePosition: "53% 82%", description: "Assiettes, serviettes, anneaux et confettis coordonnés pour six personnes." },
  { id: "ballons-minuit", name: "Arche Ballons Minuit", category: "Décoration", price: 35000, oldPrice: 42000, image: partyPack, imagePosition: "9% 20%", description: "Une arche spectaculaire noir, or et transparent, livrée en kit complet." },
];

export const partyPacks = [
  { name: "Famille", people: "4 à 6 personnes", price: 75000, items: ["Kit table complet", "Plateau de douceurs", "Ballons & cotillons"] },
  { name: "Amis", people: "8 à 10 personnes", price: 145000, items: ["Décor noir & or", "Buffet généreux", "Bulles & accessoires photo"], popular: true },
  { name: "VIP", people: "12 à 16 personnes", price: 295000, items: ["Scénographie premium", "Buffet Signature", "Service de mise en place"] },
];

export const formatPrice = (value: number) => `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;

export const getProduct = (id: string) => products.find((product) => product.id === id);