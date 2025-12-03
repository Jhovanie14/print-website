"use client";

/* eslint-disable @next/next/no-img-element */
export default function AnimatedBrands() {
  const brands = Array.from({ length: 12 }, (_, i) => `/brands/brand-${i + 1}.svg`);

  return (
    <div className="relative overflow-hidden py-4">
      <div className="flex animate-scroll gap-12 items-center">
        {/* First set of brands */}
        {brands.map((brand, i) => (
          <div
            key={`first-${i}`}
            className="flex-shrink-0 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 px-4"
          >
            <img
              src={brand}
              alt={`Brand ${i + 1}`}
              width={120}
              height={60}
              className="h-12 w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {brands.map((brand, i) => (
          <div
            key={`second-${i}`}
            className="flex-shrink-0 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 px-4"
          >
            <img
              src={brand}
              alt={`Brand ${i + 1}`}
              width={120}
              height={60}
              className="h-12 w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

