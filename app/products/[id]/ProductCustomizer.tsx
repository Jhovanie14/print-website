"use client";

import { useState } from "react";
import { Plus, Minus, Upload } from "lucide-react";
import Button from "@/components/ui/Button";
import { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface ProductCustomizerProps {
  product: Product;
}

export default function ProductCustomizer({ product }: ProductCustomizerProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.specs.sizes[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(product.specs.materials[0]);
  const [selectedFinish, setSelectedFinish] = useState(product.specs.finishes[0]);
  const [selectedColor, setSelectedColor] = useState(product.specs.colors[0]);

  const basePrice = product.priceFrom;
  const bulkDiscount = quantity >= 100 ? 0.15 : quantity >= 50 ? 0.1 : quantity >= 25 ? 0.05 : 0;
  const finalPrice = basePrice * quantity * (1 - bulkDiscount);

  return (
    <>
      {/* Customization Options */}
      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Quantity</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-secondary transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg py-2"
            />
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-secondary transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Size</label>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
          >
            {product.specs.sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Material</label>
          <select
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
          >
            {product.specs.materials.map((material) => (
              <option key={material} value={material}>
                {material}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Finish</label>
          <select
            value={selectedFinish}
            onChange={(e) => setSelectedFinish(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
          >
            {product.specs.finishes.map((finish) => (
              <option key={finish} value={finish}>
                {finish}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Color</label>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
          >
            {product.specs.colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary mb-2">Upload Design</label>
          <button className="w-full px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 hover:border-secondary transition-colors flex items-center justify-center gap-2">
            <Upload className="w-5 h-5" />
            <span>Click to upload or drag and drop</span>
          </button>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-surface rounded-xl p-6 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-2xl font-bold text-primary">{formatPrice(finalPrice)}</span>
        </div>
        {bulkDiscount > 0 && (
          <div className="text-sm text-success">
            You save {bulkDiscount * 100}% on bulk order!
          </div>
        )}
        <div className="text-sm text-text-secondary mt-2">
          Turnaround: {product.turnaround}
        </div>
      </div>

      <div className="flex gap-4">
        <Button href="/quote" variant="primary" size="lg" className="flex-1">
          Add to Quote
        </Button>
        <Button variant="outline" size="lg">
          Request Sample
        </Button>
      </div>
    </>
  );
}

