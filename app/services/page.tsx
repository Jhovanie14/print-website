"use client";

import { motion } from "framer-motion";
import ServiceCard from "@/components/cards/ServiceCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 3D Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary/30 to-accent/20" />
        <div className="absolute inset-0 hero-3d-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(108,99,255,0.1),transparent_50%)]" />

        {/* Animated 3D Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-secondary/30 to-accent/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-gold/20 to-accent/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-secondary/10 to-gold/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              Our Services
            </h1>
            <p className="hero-subtitle text-white/90 max-w-3xl mx-auto">
              Comprehensive printing solutions tailored to your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Service Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Service</th>
                  <th className="px-6 py-4 text-left">Starting Price</th>
                  <th className="px-6 py-4 text-left">Turnaround</th>
                  <th className="px-6 py-4 text-left">Best For</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, index) => (
                  <tr
                    key={service.id}
                    className={index % 2 === 0 ? "bg-white" : "bg-surface"}
                  >
                    <td className="px-6 py-4 font-semibold text-primary">
                      {service.name}
                    </td>
                    <td className="px-6 py-4">${service.priceFrom}</td>
                    <td className="px-6 py-4">{service.turnaround}</td>
                    <td className="px-6 py-4 text-text-secondary">
                      {service.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Can&apos;t find what you need?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us and we&apos;ll create a custom solution for you
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-secondary px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
