"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ShoppingCart, User } from "lucide-react";
import { services } from "@/lib/data";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const navItems = [
    { name: "Services", href: "/services", hasMegaMenu: true },
    { name: "Products", href: "/products", hasMegaMenu: true },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-text-secondary">
          <div className="flex items-center gap-6">
            <a
              href="tel:+1234567890"
              className="hover:text-primary transition-colors"
            >
              📞 +1 (234) 567-890
            </a>
            <a
              href="mailto:info@printservice.com"
              className="hover:text-primary transition-colors"
            >
              ✉️ info@printservice.com
            </a>
          </div>
          <div className="text-success font-medium">
            🚚 Free Shipping Over $200
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center text-2xl font-display font-bold gradient-text"
          >
            <Image src="/print.png" alt="PrintPro" width={80} height={100} />
            PrintPro
          </Link>
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  item.hasMegaMenu && setActiveMegaMenu(item.name)
                }
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  href={item.href}
                  className="text-text-primary hover:text-secondary transition-colors font-medium flex items-center gap-1"
                >
                  {item.name}
                  {item.hasMegaMenu && <ChevronDown className="w-4 h-4" />}
                </Link>

                <AnimatePresence>
                  {activeMegaMenu === item.name && item.hasMegaMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-6"
                    >
                      {item.name === "Services" && (
                        <div className="grid grid-cols-2 gap-4">
                          {services.slice(0, 6).map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.slug}`}
                              className="p-3 rounded-lg hover:bg-surface transition-colors group"
                            >
                              <div className="font-semibold text-primary group-hover:text-secondary transition-colors">
                                {service.name}
                              </div>
                              <div className="text-sm text-text-secondary mt-1">
                                From ${service.priceFrom}
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                      {item.name === "Products" && (
                        <div className="space-y-2">
                          <Link
                            href="/products?category=Business Essentials"
                            className="block p-3 rounded-lg hover:bg-surface transition-colors"
                          >
                            Business Essentials
                          </Link>
                          <Link
                            href="/products?category=Marketing Materials"
                            className="block p-3 rounded-lg hover:bg-surface transition-colors"
                          >
                            Marketing Materials
                          </Link>
                          <Link
                            href="/products?category=Large Format"
                            className="block p-3 rounded-lg hover:bg-surface transition-colors"
                          >
                            Large Format
                          </Link>
                          <Link
                            href="/products?category=Packaging"
                            className="block p-3 rounded-lg hover:bg-surface transition-colors"
                          >
                            Packaging
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-text-primary hover:text-secondary transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="text-text-primary hover:text-secondary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <Link
              href="/quote"
              className="bg-gradient-to-r from-secondary to-accent text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-text-primary"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="lg:hidden fixed inset-y-0 right-0 w-full bg-white z-50 p-8 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-semibold text-text-primary hover:text-secondary transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/quote"
                onClick={() => setIsOpen(false)}
                className="bg-gradient-to-r from-secondary to-accent text-white px-6 py-3 rounded-lg font-semibold text-center mt-4"
              >
                Get Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
