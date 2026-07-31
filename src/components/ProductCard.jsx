import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product.slug}`}>
      <motion.div whileHover={{ y: -5 }} className="group">
        <div className="relative overflow-hidden rounded-xl bg-graphite/5 aspect-square">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-500 absolute inset-0"
          />
          <img
            src={product.images[1] || product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-mustard text-graphite text-[11px] font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          <span className="absolute bottom-3 left-3 bg-graphite/70 text-paper text-[10px] font-semibold px-2 py-1 rounded-full backdrop-blur-sm">
            {product.category}
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-graphite truncate">{product.name}</h3>
            <p className="text-xs text-graphite/50 mt-0.5">{product.material.split(",")[0]}</p>
            <div className="flex gap-1.5 mt-2">
              {product.colors.map((c) => (
                <span key={c.name} className="w-3.5 h-3.5 rounded-full border border-graphite/15" style={{ backgroundColor: c.hex }} title={c.name} />
              ))}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <span className="text-sm font-bold text-graphite">₹{product.price.toLocaleString("en-IN")}</span>
            {product.compareAtPrice && (
              <div className="text-xs text-graphite/40 line-through">₹{product.compareAtPrice.toLocaleString("en-IN")}</div>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
