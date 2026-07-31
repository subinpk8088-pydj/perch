import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, MessageCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import Reveal from "../components/Reveal";
import { useCart } from "../context/CartContext.jsx";
import { waLink } from "../data";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, count } = useCart();

  const checkoutText = () => {
    const lines = items.map((i) => `• ${i.name} (${i.color}, ${i.variant}) x${i.qty} — ₹${i.price * i.qty}`).join("\n");
    return `Hi! I'd like to order:\n${lines}\n\nSubtotal: ₹${subtotal}`;
  };

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 bg-paper min-h-screen flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag className="w-14 h-14 text-graphite/15 mb-4" />
        <h1 className="font-display font-semibold text-2xl text-graphite mb-2">Your cart is empty.</h1>
        <p className="text-graphite/60 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-graphite text-paper font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/85 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= 12000 ? 0 : 499;

  return (
    <div className="pt-28 pb-24 bg-paper min-h-screen">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="mb-10">
          <span className="text-steel text-xs font-bold uppercase tracking-[0.2em]">Your Cart</span>
          <h1 className="mt-3 font-display font-semibold text-4xl text-graphite">{count} item{count !== 1 ? "s" : ""}</h1>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {items.map((i, idx) => (
              <Reveal key={i.key} delay={idx * 0.05}>
                <div className="flex gap-5 border-b border-graphite/10 pb-6">
                  <img src={i.image} alt={i.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-graphite">{i.name}</h3>
                        <p className="text-sm text-graphite/50 mt-1">{i.color} · {i.variant}</p>
                      </div>
                      <span className="font-semibold text-graphite whitespace-nowrap">₹{(i.price * i.qty).toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3 border border-graphite/20 rounded-full px-3 py-1.5">
                        <button onClick={() => updateQty(i.key, i.qty - 1)}><Minus className="w-3.5 h-3.5" /></button>
                        <span className="text-sm font-semibold w-4 text-center">{i.qty}</span>
                        <button onClick={() => updateQty(i.key, i.qty + 1)}><Plus className="w-3.5 h-3.5" /></button>
                      </div>
                      <button onClick={() => removeItem(i.key)} className="text-graphite/50 hover:text-steel flex items-center gap-1.5 text-xs font-medium">
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="bg-white rounded-2xl border border-graphite/8 p-7 sticky top-28">
              <h3 className="font-display font-semibold text-lg text-graphite mb-5">Order Summary</h3>
              <div className="flex justify-between text-sm text-graphite/60 mb-2">
                <span>Subtotal</span><span className="text-graphite font-medium">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm text-graphite/60 mb-4">
                <span>Delivery</span><span className="text-graphite font-medium">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-graphite border-t border-graphite/10 pt-4 mb-6">
                <span>Total</span><span>₹{(subtotal + shipping).toLocaleString("en-IN")}</span>
              </div>
              <motion.a
                whileTap={{ scale: 0.97 }}
                href={waLink(checkoutText())}
                target="_blank" rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-graphite text-paper font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/85 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Checkout on WhatsApp
              </motion.a>
              <p className="text-xs text-graphite/50 text-center mt-3">We'll confirm delivery dates and payment over WhatsApp.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
