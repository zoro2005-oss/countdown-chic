import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, type Category } from "@/data/products";

export const Route = createFileRoute("/catalogue")({
  head: () => ({ meta: [{ title: "Catalogue — Réveillon 31" }, { name: "description", content: "Explorez notre sélection Nouvel An : décoration, tenues, cadeaux, table et étincelles." }, { property: "og:title", content: "Catalogue — Réveillon 31" }, { property: "og:description", content: "Tout pour composer une nuit inoubliable à Cotonou." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: CataloguePage,
});

function CataloguePage() {
  const [category, setCategory] = useState<Category>("Tout");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const visible = useMemo(() => {
    const result = products.filter((product) => (category === "Tout" || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase().trim()));
    return [...result].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [category, search, sort]);
  return <div className="page-shell"><div className="mx-auto max-w-[1440px] px-5 md:px-8"><p className="section-kicker">Tous les essentiels</p><h1 className="section-title">Votre nuit,<br /><em>à votre manière.</em></h1><div className="mt-12 flex flex-col gap-5 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between"><div className="flex gap-2 overflow-x-auto pb-1">{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`whitespace-nowrap border px-4 py-2 text-xs transition-colors ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>{item}</button>)}</div><div className="flex gap-3"><label className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} maxLength={80} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher" className="pl-9" aria-label="Rechercher un produit" /></label><select value={sort} onChange={(event) => setSort(event.target.value)} className="h-9 border border-input bg-background px-3 text-xs text-foreground" aria-label="Trier les produits"><option value="featured">Sélection</option><option value="low">Prix croissant</option><option value="high">Prix décroissant</option></select></div></div><p className="mt-7 text-xs text-muted-foreground">{visible.length} article{visible.length > 1 ? "s" : ""}</p><div className="mt-8 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>{!visible.length && <p className="py-20 text-center text-muted-foreground">Aucun article ne correspond à votre recherche.</p>}</div></div>;
}