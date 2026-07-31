import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Wrench, Star } from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard.jsx";
import ChairAssembly from "../components/ChairAssembly.jsx";
import { CHAIRS } from "../data";

const FEATURED = [CHAIRS[0], CHAIRS[4], CHAIRS[2], CHAIRS[6]];

const VALUES = [
  { icon: ShieldCheck, title: "Built for Daily Use", desc: "Every chair rated for real weight capacity and real hours, not showroom photos." },
  { icon: Truck, title: "Free Delivery Over ₹12,000", desc: "Tracked delivery across India, most orders in 3–7 days." },
  { icon: Wrench, title: "Assembly Included", desc: "Where assembly is needed, we handle it on-site." },
];

const CATEGORY_TILES = [
  { label: "Office", category: "Office", img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&q=80" },
  { label: "Dining", category: "Dining", img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80" },
  { label: "Lounge", category: "Lounge", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80" },
  { label: "Outdoor", category: "Outdoor", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 bg-paper overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-steel border border-steel/30 rounded-full px-4 py-1.5 mb-6">
              Ergonomic & Design Chairs
            </span>
            <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-graphite leading-[1.05] mb-6">
              Chairs built to be <span className="text-steel">sat in.</span>
            </h1>
            <p className="text-graphite/60 text-base sm:text-lg max-w-md leading-relaxed mb-8">
              Not just designed to photograph well — every Perch chair is tested for real hours, real weight, and
              real daily use, across office, dining, lounge, and outdoor.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-graphite text-paper font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/85 transition-colors">
                Shop All Chairs <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/shop" className="inline-flex items-center gap-2 border border-graphite/20 text-graphite font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/5 transition-colors">
                Browse Office Chairs
              </Link>
            </div>
          </motion.div>

          <div className="flex justify-center">
            <ChairAssembly className="w-64 sm:w-80 lg:w-96" />
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="py-10 sm:py-14 bg-paper border-y border-graphite/8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_TILES.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <Link to="/shop" state={{ category: c.category }} className="relative rounded-2xl overflow-hidden aspect-[4/3] group block">
                <img src={c.img} alt={c.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-graphite/10 to-transparent" />
                <span className="absolute bottom-4 left-4 text-paper font-display font-semibold text-lg">{c.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Value strip */}
      <section className="bg-graphite py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-steel/20 flex items-center justify-center flex-shrink-0">
                <v.icon className="w-4.5 h-4.5 text-steel" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-paper">{v.title}</h3>
                <p className="text-xs text-paper/50 mt-0.5">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured chairs */}
      <section className="py-20 sm:py-28 bg-paper">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex items-end justify-between mb-12">
            <div>
              <span className="text-steel text-xs font-bold uppercase tracking-[0.2em]">Bestsellers</span>
              <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-graphite">Most sat in this month.</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex items-center gap-1.5 text-graphite text-sm font-semibold hover:text-steel transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {FEATURED.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 sm:py-28 bg-steel/10">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
          <Reveal>
            <div className="flex justify-center gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-mustard text-mustard" />)}
            </div>
            <p className="font-display text-xl sm:text-2xl text-graphite leading-snug">
              "Switched my whole team to the Meridian task chair. First ergonomic chair that didn't need a three-week
              adjustment period to feel right."
            </p>
            <p className="mt-5 text-sm font-semibold text-graphite/50">— Devika R., Operations Lead</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-graphite relative overflow-hidden">
        <motion.div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-steel/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <Reveal>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-paper mb-5">
              Find the chair that fits how you actually sit.
            </h2>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-mustard text-graphite font-semibold rounded-full px-7 py-3.5 hover:bg-[#bd8f45] transition-colors">
              Shop All Chairs
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
