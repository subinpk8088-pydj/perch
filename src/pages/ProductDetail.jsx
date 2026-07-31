import React, { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Check, Truck, Wrench, ShieldCheck } from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard.jsx";
import { getChairBySlug, CHAIRS } from "../data";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getChairBySlug(slug);
  const { addItem } = useCart();

  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(product?.colors[0]?.name);
  const [variant, setVariant] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <Navigate to="/shop" replace />;

  const related = CHAIRS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const isLight = (hex) => ["#EDE6D6", "#D8CBB0", "#C9A876"].includes(hex);

  const handleAdd = () => {
    if (!variant) return;
    addItem(product, color, variant, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="pt-28 pb-24 bg-paper min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <motion.div key={activeImg} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} className="rounded-2xl overflow-hidden bg-graphite/5 aspect-square mb-4">
              <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img} onClick={() => setActiveImg(i)}
                  className={`rounded-lg overflow-hidden aspect-square border-2 transition-colors ${activeImg === i ? "border-steel" : "border-transparent"}`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <Reveal>
            <span className="text-steel text-xs font-bold uppercase tracking-[0.2em]">{product.category}</span>
            <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-graphite mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-graphite">₹{product.price.toLocaleString("en-IN")}</span>
              {product.compareAtPrice && (
                <span className="text-base text-graphite/40 line-through">₹{product.compareAtPrice.toLocaleString("en-IN")}</span>
              )}
            </div>
            <p className="text-graphite/60 leading-relaxed mb-8">{product.description}</p>

            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-graphite mb-2 block">Color: {color}</span>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name} onClick={() => setColor(c.name)}
                    className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${color === c.name ? "border-steel scale-110" : "border-transparent"}`}
                    style={{ backgroundColor: c.hex }} title={c.name}
                  >
                    {color === c.name && <Check className="w-4 h-4" style={{ color: isLight(c.hex) ? "#1D1D1B" : "#F5F4F0" }} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-graphite mb-2 block">
                {product.variantLabel} {!variant && <span className="text-steel normal-case font-normal">— please select</span>}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v} onClick={() => setVariant(v)}
                    className={`px-4 h-11 rounded-lg border text-sm font-semibold transition-colors ${
                      variant === v ? "bg-graphite text-paper border-graphite" : "border-graphite/20 text-graphite hover:border-graphite/50"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-3 border border-graphite/20 rounded-full px-3 py-2">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="w-4 h-4" /></button>
                <span className="text-sm font-semibold w-5 text-center">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)}><Plus className="w-4 h-4" /></button>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-graphite text-paper font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/85 transition-colors"
              >
                {added ? (<><Check className="w-4 h-4" /> Added to Cart</>) : "Add to Cart"}
              </motion.button>
            </div>

            <div className="border-t border-graphite/10 pt-6 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-graphite mb-4">Specifications</h3>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                {product.specs.map((s) => (
                  <React.Fragment key={s.label}>
                    <dt className="text-graphite/50">{s.label}</dt>
                    <dd className="text-graphite font-medium">{s.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-3 text-sm text-graphite/60">
              <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Free delivery on orders over ₹12,000</span>
              <span className="flex items-center gap-2"><Wrench className="w-4 h-4" /> Assembly included where required</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Genuine manufacturer warranty</span>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <Reveal><h2 className="font-display font-semibold text-2xl text-graphite mb-8">More from {product.category}</h2></Reveal>
            <div className="grid sm:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08}><ProductCard product={p} /></Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
