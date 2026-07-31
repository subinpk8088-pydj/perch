import React from "react";
import { Link } from "react-router-dom";
import { Armchair, Instagram, Facebook, MessageCircle } from "lucide-react";
import { waLink } from "../data";

export default function Footer() {
  return (
    <footer className="bg-graphite text-paper/80 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid sm:grid-cols-4 gap-10">
        <div className="sm:col-span-2">
          <span className="flex items-center gap-2 font-display font-semibold text-lg text-paper">
            <Armchair className="w-5 h-5 text-steel" /> PERCH
          </span>
          <p className="mt-4 text-sm text-paper/50 leading-relaxed max-w-sm">
            Office, dining, lounge, accent, and outdoor chairs — built for the way people actually sit, not just how
            a chair photographs.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-paper mb-4">Shop</h4>
          <ul className="space-y-2.5 text-sm text-paper/50">
            <li><Link to="/shop" className="hover:text-paper">All Chairs</Link></li>
            <li><Link to="/shop" className="hover:text-paper">Office</Link></li>
            <li><Link to="/shop" className="hover:text-paper">Dining</Link></li>
            <li><Link to="/shop" className="hover:text-paper">Lounge</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-paper mb-4">Support</h4>
          <ul className="space-y-2.5 text-sm text-paper/50">
            <li><Link to="/contact" className="hover:text-paper">Contact Us</Link></li>
            <li><Link to="/contact" className="hover:text-paper">Delivery Info</Link></li>
            <li>
              <a href={waLink("Hi! I have a question about an order.")} target="_blank" rel="noreferrer" className="hover:text-paper flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-12 pt-6 border-t border-paper/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-paper/40">
        <span>© {new Date().getFullYear()} Perch. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-paper flex items-center gap-1.5"><Instagram className="w-3.5 h-3.5" /> Instagram</a>
          <a href="#" className="hover:text-paper flex items-center gap-1.5"><Facebook className="w-3.5 h-3.5" /> Facebook</a>
        </div>
      </div>
    </footer>
  );
}
