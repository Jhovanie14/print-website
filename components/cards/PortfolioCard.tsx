"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PortfolioProject } from "@/lib/data";

interface PortfolioCardProps {
  project: PortfolioProject;
  index?: number;
}

export default function PortfolioCard({ project, index = 0 }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/portfolio/${project.slug}`}>
        <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover">
          <div className="relative h-80 bg-gray-100">
            <Image
              src={project.featuredImage}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform">
              <div className="text-white">
                <div className="text-sm text-gray-300 mb-1">{project.category}</div>
                <h3 className="text-2xl font-display font-bold mb-2">{project.title}</h3>
                <div className="text-sm text-gray-300">{project.client} • {project.year}</div>
              </div>
            </div>
          </div>
          
          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary">
              {project.category}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

