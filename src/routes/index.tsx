import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, type ComponentType } from "react";
import { ArrowRight, BadgeCheck, Clock3, RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductCard } from "@/components/ProductCard";
import { SmartImage } from "@/components/SmartImage";
import { products, partyPacks, formatPrice } from "@/data/products";
import { useCountdown } from "@/hooks/use-countdown";
import heroImage from "@/assets/newyear-hero.jpg";
import partyPackImage from "@/assets/party-pack.jpg";
import collectionA from "@/assets/product-collection-a.jpg";
import collectionB from "@/assets/product-collection-b.jpg";

const HeroScene = lazy(() => import("@/components/HeroScene"));

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Réveillon 31 — Fais du 31 une nuit inoubliable" },
    { name: "description", content: "Décoration, tenues, cadeaux et packs de fête livrés à Cotonou pour un réveillon inoubliable." },
    { property: "og:title", content: "Réveillon 31 — La fête commence ici" },
    { property: "og:description", content: "La sélection premium du Nouvel An au Bénin." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: HomePage,
});

function Countdown() {
  const countdown = useCountdown();
  const cells = [[countdown.days, "Jours"], [countdown.hours, "Heures"], [countdown.minutes, "Minutes"], [countdown.seconds, "Secondes"]] as const;
  return <div><p className="mb-4 text-[0.62rem] uppercase tracking-[0.24em] text-primary">Cap sur le {countdown.label}</p><div className="grid max-w-xl grid-cols-4 border-y border-border/70 py-4">{cells.map(([value, label]) => <div key={label} className="border-r border-border/60 px-2 first:pl-0 last:border-0"><strong className="block font-display text-2xl text-foreground sm:text-4xl">{String(value).padStart(2, "0")}</strong><span className="text-[0.56rem] uppercase tracking-[0.12em] text-muted-foreground">{label}</span></div>)}</div></div>;
}

function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cleanup: () => void = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.from(".hero-line", { yPercent: 115, duration: 1.1, stagger: 0.12, ease: "power4.out" });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => gsap.from(element, { y: 42, opacity: 0, duration: 0.9, scrollTrigger: { trigger: element, start: "top 88%" } }));
        gsap.from(".product-card", { y: 55, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: ".product-grid", start: "top 80%" } });
      }, root);
      cleanup = () => { context.revert(); };
    });
    return () => cleanup();
  }, []);

  return (
    <div ref={root}>
      <section className="relative flex min-h-[92svh] items-end overflow-hidden pt-20">
        <SmartImage src={heroImage} alt="Amis élégants célébrant le Nouvel An sur un toit à Cotonou" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full" />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 hidden opacity-55 lg:block"><Suspense fallback={null}><HeroScene /></Suspense></div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-10 px-5 pb-14 pt-32 md:px-8 lg:grid-cols-[1fr_.72fr] lg:pb-20">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.28em] text-primary">Cotonou · Édition réveillon</p>
            <h1 className="max-w-4xl overflow-hidden font-display text-5xl leading-[0.98] text-foreground sm:text-7xl lg:text-[6.4rem]"><span className="hero-line block">Fais du 31</span><span className="hero-line block italic text-primary">une nuit</span><span className="hero-line block">inoubliable.</span></h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-foreground/80 sm:text-base">Décors spectaculaires, tenues choisies et tables prêtes à célébrer. Tout ce qu’il faut, livré avant minuit.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="h-12 px-7"><Link to="/catalogue">Commander <ArrowRight /></Link></Button><Button asChild variant="outline" size="lg" className="h-12 border-foreground/30 bg-background/20 px-7 backdrop-blur"><Link to="/packs">Voir les packs</Link></Button></div>
          </div>
          <div className="self-end lg:justify-self-end"><Countdown /></div>
        </div>
      </section>

      <section className="border-y border-border bg-card px-5 py-6 md:px-8"><div className="mx-auto grid max-w-[1440px] gap-5 sm:grid-cols-3">{([{ icon: Truck, title: "Livraison rapide", text: "Cotonou & environs" }, { icon: ShieldCheck, title: "Paiement démo", text: "Aucun débit réel" }, { icon: RotateCcw, title: "Satisfait ou remboursé", text: "Conditions transparentes" }] as { icon: ComponentType<{ className?: string }>; title: string; text: string }[]).map(({ icon: Icon, title, text }) => <div key={title} className="flex items-center gap-4"><Icon className="text-primary" /><div><p className="text-sm font-medium">{title}</p><p className="text-xs text-muted-foreground">{text}</p></div></div>)}</div></section>

      <section className="px-5 py-24 md:px-8 lg:py-32"><div className="mx-auto max-w-[1440px]"><div data-reveal className="mb-12 flex items-end justify-between gap-4"><div><p className="section-kicker">La sélection R31</p><h2 className="section-title">Les essentiels<br /><em>du grand soir</em></h2></div><Button asChild variant="link" className="hidden sm:inline-flex"><Link to="/catalogue">Tout voir <ArrowRight /></Link></Button></div><div className="product-grid grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{products.filter((product) => product.featured).concat(products.slice(10, 11)).map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

      <section className="overflow-hidden bg-secondary px-5 py-24 md:px-8 lg:py-32"><div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><SmartImage src={partyPackImage} alt="Table de réveillon noire et or dressée pour une soirée entre amis" loading="lazy" width={1600} height={912} className="aspect-[4/3] rounded-sm" /><div data-reveal><p className="section-kicker">Packs soirée</p><h2 className="section-title">On s’occupe de tout.<br /><em>Vous célébrez.</em></h2><div className="mt-10 space-y-3">{partyPacks.map((pack) => <div key={pack.name} className="flex items-center justify-between border-b border-border py-5"><div><p className="font-display text-2xl">Pack {pack.name} {pack.popular && <span className="ml-2 align-middle text-[0.55rem] uppercase tracking-[0.16em] text-primary">Le plus populaire</span>}</p><p className="text-xs text-muted-foreground">{pack.people}</p></div><strong className="text-sm text-primary">{formatPrice(pack.price)}</strong></div>)}</div><Button asChild className="mt-8"><Link to="/packs">Composer ma soirée <ArrowRight /></Link></Button></div></div></section>

      <section className="px-5 py-24 md:px-8 lg:py-32"><div className="mx-auto max-w-[1440px]"><div data-reveal className="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p className="section-kicker">Offre flash</p><h2 className="section-title">L’éclat à prix<br /><em>de fête.</em></h2></div><div className="border-l border-primary pl-6"><div className="flex items-center gap-2 text-primary"><Clock3 className="h-4 w-4" /><span className="text-xs uppercase tracking-[0.18em]">Jusqu’au 15 décembre</span></div><p className="mt-3 text-sm leading-6 text-muted-foreground">Profitez de 10 % avec le code <strong className="text-foreground">NOUVELAN</strong>. Livraison garantie avant le 31 pour toute commande confirmée avant la date limite.</p></div></div><div className="mt-12 grid gap-5 md:grid-cols-2"><SmartImage src={collectionA} alt="Sélection cadeau et champagne en décor noir et or" loading="lazy" width={1024} height={1024} className="aspect-[4/3] rounded-sm" /><SmartImage src={collectionB} alt="Tenue de soirée noire et accessoires dorés" loading="lazy" width={1024} height={1024} className="aspect-[4/3] rounded-sm" /></div></div></section>

      <section className="bg-card px-5 py-24 md:px-8 lg:py-32"><div className="mx-auto max-w-[1100px]"><div data-reveal className="text-center"><p className="section-kicker">Ils ont célébré avec nous</p><h2 className="section-title">Des souvenirs qui<br /><em>brillent encore.</em></h2></div><div className="mt-14 grid gap-5 md:grid-cols-3">{[["Afi D.", "Tout était magnifique et livré à temps. Notre salon était méconnaissable."], ["Marius K.", "Le pack Amis nous a évité tout le stress. Une vraie belle surprise."], ["Nadia S.", "La sélection est chic, les détails soignés et le service très réactif."]].map(([name, quote]) => <blockquote key={name} className="border border-border p-6"><Sparkles className="mb-5 text-primary" /><p className="font-display text-xl leading-8">« {quote} »</p><footer className="mt-6 text-xs uppercase tracking-[0.16em] text-muted-foreground">{name} · Avis démo</footer></blockquote>)}</div><p className="mt-7 text-center text-xs text-muted-foreground"><BadgeCheck className="mr-2 inline h-4 w-4 text-primary" />Plus de 1 200 commandes de démonstration inspirent cette vitrine.</p></div></section>

      <section className="px-5 py-24 md:px-8 lg:py-32"><div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[.7fr_1fr]"><div data-reveal><p className="section-kicker">Questions fréquentes</p><h2 className="section-title">Avant de<br /><em>faire la fête.</em></h2></div><Accordion type="single" collapsible className="w-full">{[["Livrez-vous partout au Bénin ?", "Cette vitrine présente une livraison à Cotonou et dans les environs. Les autres destinations sont confirmées au cas par cas."], ["Le paiement est-il réel ?", "Non. Tout le parcours est une démonstration : aucun compte n’est débité et aucune donnée bancaire n’est transmise."], ["Puis-je modifier mon pack ?", "Oui, contactez-nous via WhatsApp pour composer une sélection adaptée à votre nombre d’invités."], ["Comment fonctionne le code NOUVELAN ?", "Saisissez-le dans le panier pour appliquer une remise de démonstration de 10 %."]].map(([q, a], index) => <AccordionItem key={q} value={`item-${index}`}><AccordionTrigger className="py-6 text-base">{q}</AccordionTrigger><AccordionContent className="max-w-xl leading-7 text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion></div></section>
    </div>
  );
}