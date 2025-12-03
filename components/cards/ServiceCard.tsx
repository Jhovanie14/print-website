"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Service } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/services/${service.slug}`}>
        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover h-full flex flex-col">
          <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-secondary/10 to-accent/10 group-hover:scale-105 transition-transform">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover"
            />
          </div>
          
          <h3 className="text-2xl font-display font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
            {service.name}
          </h3>
          
          <p className="text-text-secondary mb-4 flex-grow">
            {service.description}
          </p>

          <div className="flex items-center justify-between mt-6">
            <div>
              <div className="text-sm text-text-secondary">Starting from</div>
              <div className="text-2xl font-bold text-primary">{formatPrice(service.priceFrom)}</div>
            </div>
            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>

          {service.popular && (
            <div className="mt-4 inline-block bg-gold text-primary text-xs font-semibold px-3 py-1 rounded-full">
              Popular
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

