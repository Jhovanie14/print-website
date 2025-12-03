"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";
import { Testimonial } from "@/lib/data";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl p-8 shadow-lg h-full flex flex-col"
    >
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < testimonial.rating ? "fill-gold text-gold" : "text-gray-300"
            }`}
          />
        ))}
      </div>

      <p className="text-text-primary mb-6 flex-grow text-lg italic">
        &quot;{testimonial.text}&quot;
      </p>

      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-primary flex items-center gap-2">
            {testimonial.name}
            {testimonial.verified && (
              <CheckCircle className="w-4 h-4 text-success" />
            )}
          </div>
          <div className="text-sm text-text-secondary">
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

