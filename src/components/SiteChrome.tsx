import { Link } from "@tanstack/react-router";
import { Menu, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/data/products";
import { SmartImage } from "@/components/SmartImage";

export function Header() {
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = [["/catalogue", "La sélection"], ["/packs", "Packs soirée"], ["/contact", "Contact"]] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-8">
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}><Menu /></Button>
        <Link to="/" className="flex items-baseline gap-2" aria-label="Réveillon 31, accueil">
          <span className="font-display text-2xl text-primary">R31</span><span className="hidden text-[0.58rem] uppercase tracking-[0.25em] text-muted-foreground sm:inline">Réveillon</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {links.map(([to, label]) => <Link key={to} to={to} className="text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }}>{label}</Link>)}
        </nav>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Panier, ${count} articles`} onClick={() => setOpen(true)}>
          <ShoppingBag />
          {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.6rem] font-bold text-primary-foreground">{count}</span>}
        </Button>
      </div>
      {mobileOpen && <div className="fixed inset-0 z-50 min-h-screen bg-background p-6 md:hidden"><div className="flex justify-end"><Button variant="ghost" size="icon" aria-label="Fermer le menu" onClick={() => setMobileOpen(false)}><X /></Button></div><nav className="mt-16 flex flex-col gap-8">{links.map(([to, label]) => <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="font-display text-4xl text-foreground">{label}</Link>)}</nav></div>}
    </header>
  );
}

export function CartDrawer() {
  const { items, isOpen, setOpen, subtotal, updateQuantity, removeItem } = useCart();
  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full border-border bg-background sm:max-w-md">
        <SheetTitle className="font-display text-3xl">Votre panier</SheetTitle>
        <SheetDescription>{items.length ? `${items.length} sélection${items.length > 1 ? "s" : ""} pour le grand soir.` : "Votre soirée commence ici."}</SheetDescription>
        <div className="mt-8 flex max-h-[62vh] flex-col gap-5 overflow-y-auto pr-1">
          {items.length === 0 && <div className="border-y border-border py-12 text-center text-sm text-muted-foreground">Votre panier est vide.</div>}
          {items.map((item) => <div key={item.id} className="flex gap-4 border-b border-border pb-5"><SmartImage src={item.image} alt="" width={90} height={90} className="h-24 w-20 shrink-0 rounded-sm" style={{ objectPosition: item.imagePosition }} /><div className="min-w-0 flex-1"><p className="font-display text-lg">{item.name}</p><p className="mt-1 text-xs text-primary">{formatPrice(item.price)}</p><div className="mt-4 flex items-center gap-2"><Button variant="outline" size="icon" className="h-7 w-7" aria-label="Diminuer" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus /></Button><span className="w-6 text-center text-xs">{item.quantity}</span><Button variant="outline" size="icon" className="h-7 w-7" aria-label="Augmenter" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus /></Button><Button variant="ghost" size="icon" className="ml-auto h-7 w-7 text-muted-foreground" aria-label="Supprimer" onClick={() => removeItem(item.id)}><Trash2 /></Button></div></div></div>)}
        </div>
        {items.length > 0 && <div className="absolute inset-x-6 bottom-6 border-t border-border bg-background pt-5"><div className="mb-4 flex justify-between text-sm"><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div><Button asChild className="h-12 w-full" onClick={() => setOpen(false)}><Link to="/panier">Voir le panier</Link></Button></div>}
      </SheetContent>
    </Sheet>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-5 pb-8 pt-16 md:px-8">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-4">
        <div className="md:col-span-2"><p className="font-display text-4xl text-primary">R31</p><p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">La sélection qui transforme votre réveillon à Cotonou et environs, du premier éclat au dernier toast.</p></div>
        <div><p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">Explorer</p><div className="flex flex-col gap-3 text-sm text-muted-foreground"><Link to="/catalogue">Catalogue</Link><Link to="/packs">Packs soirée</Link><Link to="/contact">Contact</Link></div></div>
        <div><p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">Service</p><p className="text-sm leading-7 text-muted-foreground">Lun–Sam · 8h–20h<br />Cotonou, Bénin<br />+229 01 90 00 31 31</p></div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1440px] flex-col gap-3 border-t border-border pt-6 text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} Réveillon 31</span><span className="text-primary">Mode démo : aucun paiement réel</span></div>
    </footer>
  );
}

export function WhatsAppButton() {
  const { items, subtotal } = useCart();
  const message = items.length ? `Bonjour R31, voici ma sélection : ${items.map((item) => `${item.quantity}× ${item.name}`).join(", ")} — Total ${formatPrice(subtotal)}.` : "Bonjour R31, je souhaite préparer mon réveillon.";
  return <a href={`https://wa.me/2290190003131?text=${encodeURIComponent(message.slice(0, 600))}`} target="_blank" rel="noreferrer" aria-label="Nous contacter sur WhatsApp" className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground shadow-2xl transition-transform hover:scale-105"><span className="text-xs font-bold">WA</span></a>;
}