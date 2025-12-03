"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Eye } from "lucide-react";
import { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/products/${product.slug}`}>
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover">
          <div className="relative h-64 bg-gray-100 overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="bg-white rounded-full p-2 shadow-lg hover:bg-secondary hover:text-white transition-colors">
                <Eye className="w-5 h-5" />
              </button>
            </div>
            {product.featured && (
              <div className="absolute top-4 left-4 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                Featured
              </div>
            )}
          </div>
          
          <div className="p-6">
            <div className="text-sm text-text-secondary mb-1">{product.category}</div>
            <h3 className="text-xl font-display font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
              {product.name}
            </h3>
            
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-gold text-gold"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                ({product.reviews})
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-text-secondary">From</div>
                <div className="text-2xl font-bold text-primary">{formatPrice(product.priceFrom)}</div>
              </div>
              <div className="text-sm text-text-secondary">{product.turnaround}</div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

