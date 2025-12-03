"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default function PricingPage() {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(100);
  const [selectedSize, setSelectedSize] = useState("");

  const calculatePrice = () => {
    if (!selectedProduct) return 0;
    const product = products.find((p) => p.slug === selectedProduct);
    if (!product) return 0;
    const basePrice = product.priceFrom;
    const bulkDiscount = quantity >= 1000 ? 0.2 : quantity >= 500 ? 0.15 : quantity >= 100 ? 0.1 : 0;
    return basePrice * quantity * (1 - bulkDiscount);
  };

  const pricingTiers = [
    {
      name: "Starter",
      price: 0,
      period: "month",
      description: "Perfect for small businesses and individuals",
      features: [
        "Self-service design tools",
        "Standard turnaround (7 days)",
        "Email support",
        "Pay per order",
        "Free shipping over $200",
      ],
      popular: false,
    },
    {
      name: "Business",
      price: 49,
      period: "month",
      description: "Ideal for growing businesses",
      features: [
        "Everything in Starter",
        "Priority turnaround (3-5 days)",
        "Dedicated account manager",
        "15% discount on all orders",
        "Free proofing",
        "Phone support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: null,
      period: "custom",
      description: "For large organizations with high volume",
      features: [
        "Everything in Business",
        "Same-day rush available",
        "Custom pricing",
        "Volume discounts",
        "On-site consultation",
        "24/7 support",
      ],
      popular: false,
    },
  ];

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
          <Breadcrumbs items={[{ label: "Pricing" }]} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              Transparent Pricing
            </h1>
            <p className="hero-subtitle text-white/90 max-w-3xl mx-auto">
              No hidden fees. Simple, straightforward pricing for every need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 shadow-lg relative ${
                  tier.popular ? "border-2 border-secondary scale-105" : ""
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-white" />
                    Popular
                  </div>
                )}
                <h3 className="text-2xl font-display font-bold text-primary mb-2">{tier.name}</h3>
                <p className="text-text-secondary mb-6">{tier.description}</p>
                <div className="mb-6">
                  {tier.price !== null ? (
                    <>
                      <span className="text-5xl font-bold text-primary">${tier.price}</span>
                      <span className="text-text-secondary">/{tier.period}</span>
                    </>
                  ) : (
                    <span className="text-5xl font-bold text-primary">Custom</span>
                  )}
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href={tier.name === "Enterprise" ? "/contact" : "/quote"}
                  variant={tier.popular ? "primary" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Interactive Pricing Calculator
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold text-primary mb-6">Calculate Your Price</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Product Type</label>
                  <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                  >
                    <option value="">Select a product</option>
                    {products.slice(0, 10).map((product) => (
                      <option key={product.id} value={product.slug}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                    min="1"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary to-accent rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-display font-bold mb-6">Price Estimate</h3>
              <div className="space-y-4">
                <div className="text-5xl font-bold mb-4">
                  {formatPrice(calculatePrice())}
                </div>
                {quantity >= 100 && (
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm opacity-90 mb-1">Bulk Discount Applied</div>
                    <div className="text-xl font-semibold">
                      Save {quantity >= 1000 ? "20" : quantity >= 500 ? "15" : "10"}%
                    </div>
                  </div>
                )}
                <div className="text-sm opacity-90 mt-6">
                  * Final price may vary based on specifications
                </div>
                <Button href="/quote" variant="secondary" size="lg" className="w-full mt-6">
                  Get This Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volume Pricing Chart */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Volume Pricing
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-6 font-semibold text-primary">Quantity</th>
                    <th className="text-left py-4 px-6 font-semibold text-primary">Discount</th>
                    <th className="text-left py-4 px-6 font-semibold text-primary">Price per Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { qty: "1-24", discount: "0%", price: "Base price" },
                    { qty: "25-49", discount: "5%", price: "5% off" },
                    { qty: "50-99", discount: "10%", price: "10% off" },
                    { qty: "100-499", discount: "15%", price: "15% off" },
                    { qty: "500-999", discount: "20%", price: "20% off" },
                    { qty: "1000+", discount: "Custom", price: "Contact us" },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-surface" : "bg-white"}>
                      <td className="py-4 px-6 font-semibold text-primary">{row.qty}</td>
                      <td className="py-4 px-6 text-text-secondary">{row.discount}</td>
                      <td className="py-4 px-6 text-text-secondary">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Need custom pricing?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact our sales team for personalized quotes
          </p>
          <Button href="/contact" size="lg" variant="secondary">
            Contact Sales
          </Button>
        </div>
      </section>
    </div>
  );
}

