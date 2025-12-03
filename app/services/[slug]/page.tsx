import { notFound } from "next/navigation";
import Image from "next/image";
import { CheckCircle, Clock, Palette } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { services, products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "./AnimatedSection";

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const relatedProducts = products.filter((p) =>
    p.category.toLowerCase().includes(service.name.toLowerCase().split(" ")[0])
  ).slice(0, 4);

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
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.name },
            ]}
          />
          <AnimatedSection className="max-w-3xl">
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              {service.name}
            </h1>
            <p className="hero-subtitle text-white/90 mb-8">
              {service.longDescription}
            </p>
            <Button href="/quote" size="lg" variant="primary">
              Get Quote
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-display font-bold text-primary mb-6">
                Service Overview
              </h2>
              <div className="space-y-4 text-text-secondary text-lg">
                <p>{service.longDescription}</p>
              </div>
            </div>

            <div className="bg-surface rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold text-primary mb-6">
                Key Benefits
              </h3>
              <div className="space-y-4">
                {service.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-text-primary">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Palette, title: "Available Sizes", desc: "Custom sizes available" },
              { icon: Palette, title: "Material Options", desc: "Premium materials" },
              { icon: Palette, title: "Finish Options", desc: "Multiple finishes" },
              { icon: Clock, title: "Turnaround", desc: service.turnaround },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Gallery */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Sample Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
              >
                <Image
                  src={`/placeholders/sample-${index + 1}.svg`}
                  alt={`Sample ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-sm text-text-secondary mb-1">{product.category}</div>
                  <h3 className="text-xl font-semibold text-primary mb-2">{product.name}</h3>
                  <div className="text-2xl font-bold text-primary">{formatPrice(product.priceFrom)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Ready to order?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get a free quote and start your project today
          </p>
          <Button href="/quote" size="lg" variant="secondary">
            Get Free Quote
          </Button>
        </div>
      </section>
    </div>
  );
}

