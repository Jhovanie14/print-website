import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { portfolioProjects } from "@/lib/data";
import AnimatedSection from "./AnimatedSection";

export async function generateStaticParams() {
  return portfolioProjects.slice(0, 20).map((project) => ({
    id: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = portfolioProjects.find((p) => p.slug === params.id);

  if (!project) {
    notFound();
  }

  const currentIndex = portfolioProjects.findIndex((p) => p.slug === params.id);
  const nextProject = portfolioProjects[currentIndex + 1];
  const prevProject = portfolioProjects[currentIndex - 1];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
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
        
        <div className="absolute inset-0">
          <Image
            src={project.featuredImage}
            alt={project.title}
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <Breadcrumbs
            items={[
              { label: "Portfolio", href: "/portfolio" },
              { label: project.title },
            ]}
          />
          <AnimatedSection className="text-white max-w-3xl">
            <div className="text-sm text-white/80 mb-4">{project.category} • {project.year}</div>
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              {project.title}
            </h1>
            <p className="hero-subtitle text-white/90 mb-8">
              {project.client} • {project.industry}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-4xl font-display font-bold text-primary mb-6">Project Overview</h2>
              <div className="space-y-6 text-lg text-text-secondary">
                <div>
                  <h3 className="text-2xl font-semibold text-primary mb-3">Challenge</h3>
                  <p>{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-primary mb-3">Solution</h3>
                  <p>{project.solution}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-primary mb-3">Results</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>{project.results.metric1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>{project.results.metric2}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold text-primary mb-6">Project Details</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-text-secondary">Client</div>
                  <div className="font-semibold text-primary">{project.client}</div>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Industry</div>
                  <div className="font-semibold text-primary">{project.industry}</div>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Category</div>
                  <div className="font-semibold text-primary">{project.category}</div>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Year</div>
                  <div className="font-semibold text-primary">{project.year}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <Image src={image} alt={`${project.title} ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface rounded-2xl p-12">
            <div className="text-6xl text-secondary mb-4">&quot;</div>
            <p className="text-2xl text-text-primary mb-6 italic">{project.testimonial.text}</p>
            <div>
              <div className="font-semibold text-primary text-lg">{project.testimonial.author}</div>
              <div className="text-text-secondary">{project.testimonial.role}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {prevProject ? (
              <Link
                href={`/portfolio/${prevProject.slug}`}
                className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <div>
                  <div className="text-sm">Previous Project</div>
                  <div className="font-semibold">{prevProject.title}</div>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
              >
                <div className="text-right">
                  <div className="text-sm">Next Project</div>
                  <div className="font-semibold">{nextProject.title}</div>
                </div>
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Start your project
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let&apos;s create something amazing together
          </p>
          <Button href="/quote" size="lg" variant="secondary">
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
}

