import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import ImageGallery from "./ImageGallery";
import ProductCustomizer from "./ProductCustomizer";

export async function generateStaticParams() {
  return products.slice(0, 20).map((product) => ({
    id: product.slug,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.slug === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        {/* 3D Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary/30 to-accent/20" />
        <div className="absolute inset-0 hero-3d-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(108,99,255,0.1),transparent_50%)]" />
        
        {/* Animated 3D Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-secondary/30 to-accent/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-gold/20 to-accent/20 rounded-full blur-3xl animate-float-delayed" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: product.name },
            ]}
          />
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <ImageGallery images={product.images} productName={product.name} />

            {/* Product Info */}
            <div>
              <div className="text-sm text-text-secondary mb-2">{product.category}</div>
              <h1 className="text-4xl font-display font-bold text-primary mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-text-secondary">({product.reviews} reviews)</span>
              </div>

              <div className="text-4xl font-bold text-primary mb-8">
                {formatPrice(product.priceFrom)} <span className="text-lg text-text-secondary font-normal">from</span>
              </div>

              <ProductCustomizer product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8">
            <h2 className="text-3xl font-display font-bold text-primary mb-6">Description</h2>
            <p className="text-text-secondary text-lg leading-relaxed">{product.description}</p>

            <h3 className="text-2xl font-display font-bold text-primary mt-8 mb-4">Specifications</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-text-secondary">Sizes:</span>
                <span className="ml-2 text-primary">{product.specs.sizes.join(", ")}</span>
              </div>
              <div>
                <span className="text-text-secondary">Materials:</span>
                <span className="ml-2 text-primary">{product.specs.materials.join(", ")}</span>
              </div>
              <div>
                <span className="text-text-secondary">Finishes:</span>
                <span className="ml-2 text-primary">{product.specs.finishes.join(", ")}</span>
              </div>
              <div>
                <span className="text-text-secondary">Colors:</span>
                <span className="ml-2 text-primary">{product.specs.colors.join(", ")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

