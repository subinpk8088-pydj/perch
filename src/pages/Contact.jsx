import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Send, Truck, Wrench, ShieldCheck } from "lucide-react";
import Reveal from "../components/Reveal";
import { waLink } from "../data";

const DELIVERY_INFO = [
  { icon: Truck, title: "Delivery", desc: "3–7 business days depending on item and location. Free above ₹12,000." },
  { icon: Wrench, title: "Assembly", desc: "Included for office and recliner chairs. Scheduled after delivery." },
  { icon: ShieldCheck, title: "Warranty", desc: "Frames and mechanisms covered up to 5 years depending on the chair." },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [order, setOrder] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const text = `Hi! I'm ${name || "..."}, reaching out about Perch.\nOrder ref: ${order || "—"}\nMessage: ${message || "—"}`;
    window.open(waLink(text), "_blank");
  };

  return (
    <div className="pt-28 pb-24 bg-paper min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-start mb-24">
        <Reveal>
          <span className="text-steel text-xs font-bold uppercase tracking-[0.2em]">Contact</span>
          <h1 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-graphite mb-6">Questions about a chair?</h1>
          <p className="text-graphite/60 leading-relaxed mb-8">
            Not sure which chair fits your desk, your back, or your budget? Message us and we'll help you figure it
            out before you order.
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-graphite">
              <span className="w-10 h-10 rounded-full bg-steel/10 flex items-center justify-center"><Phone className="w-4 h-4 text-steel" /></span>
              <span className="text-sm font-medium">+91 99999 99999</span>
            </li>
            <li className="flex items-center gap-3 text-graphite">
              <span className="w-10 h-10 rounded-full bg-steel/10 flex items-center justify-center"><Mail className="w-4 h-4 text-steel" /></span>
              <span className="text-sm font-medium">hello@perchchairs.in</span>
            </li>
          </ul>

          <div className="rounded-2xl overflow-hidden border border-graphite/10 h-72">
            <iframe
              title="Perch Location"
              src="https://www.google.com/maps?q=bengaluru+karnataka&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-white rounded-2xl border border-graphite/8 p-7 sm:p-9">
            <h3 className="font-display font-semibold text-xl text-graphite mb-6">Send an Enquiry</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-graphite/50 mb-1.5">Your Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full text-sm text-graphite border border-graphite/15 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-steel" placeholder="Aarav Nair" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-graphite/50 mb-1.5">Order Reference (optional)</label>
                <input value={order} onChange={(e) => setOrder(e.target.value)} className="w-full text-sm text-graphite border border-graphite/15 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-steel" placeholder="#PR1042" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-graphite/50 mb-1.5">Message</label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="w-full text-sm text-graphite border border-graphite/15 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-steel resize-none" placeholder="How can we help?" />
              </div>
              <motion.button whileTap={{ scale: 0.97 }} onClick={handleSend} className="w-full inline-flex items-center justify-center gap-2 bg-graphite text-paper font-semibold rounded-full px-6 py-3.5 hover:bg-graphite/85 transition-colors">
                <Send className="w-4 h-4" /> Send via WhatsApp
              </motion.button>
              <p className="text-xs text-graphite/50 text-center flex items-center justify-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5" /> Opens WhatsApp with your details pre-filled
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="text-center max-w-xl mx-auto mb-10">
          <span className="text-steel text-xs font-bold uppercase tracking-[0.2em]">Delivery & Support</span>
          <h2 className="mt-3 font-display font-semibold text-3xl text-graphite">What to expect after you order.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-6">
          {DELIVERY_INFO.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-graphite/10 bg-white p-6 h-full">
                <div className="w-10 h-10 rounded-full bg-steel/10 flex items-center justify-center mb-4">
                  <d.icon className="w-4.5 h-4.5 text-steel" />
                </div>
                <h3 className="font-display font-semibold text-graphite mb-2">{d.title}</h3>
                <p className="text-sm text-graphite/60 leading-relaxed">{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
