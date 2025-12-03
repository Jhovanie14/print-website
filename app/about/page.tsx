"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Award, Users, Target, Heart, Zap } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { teamMembers } from "@/lib/data";

export default function AboutPage() {
  const values = [
    { icon: Target, title: "Excellence", desc: "We strive for perfection in every project" },
    { icon: Heart, title: "Passion", desc: "We love what we do and it shows" },
    { icon: Zap, title: "Innovation", desc: "We embrace new technologies and techniques" },
    { icon: Users, title: "Partnership", desc: "We build lasting relationships with our clients" },
  ];

  const milestones = [
    { year: "2010", event: "Company Founded" },
    { year: "2015", event: "Reached 1,000 Clients" },
    { year: "2018", event: "Opened Second Facility" },
    { year: "2020", event: "Launched Online Platform" },
    { year: "2024", event: "Serving 10,000+ Clients" },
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
          <Breadcrumbs items={[{ label: "About" }]} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block bg-white/10 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-white/20">
              Founded 2010
            </div>
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              About PrintPro
            </h1>
            <p className="hero-subtitle text-white/90 max-w-2xl mx-auto">
              We&apos;re a team of passionate printing professionals dedicated to delivering excellence in every project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-display font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-text-secondary">
                <p>
                  PrintPro was founded in 2010 with a simple mission: to provide premium printing services
                  that help businesses make a lasting impression. What started as a small local print shop
                  has grown into a trusted partner for thousands of businesses nationwide.
                </p>
                <p>
                  Over the years, we&apos;ve invested in state-of-the-art equipment, built a team of expert
                  professionals, and developed processes that ensure consistent quality and fast turnaround
                  times. Today, we&apos;re proud to serve clients ranging from startups to Fortune 500 companies.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden"
            >
              <Image
                src="/services/service-2.svg"
                alt="Our facility"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-secondary to-accent" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg inline-block">
                      <div className="text-3xl font-bold text-secondary mb-2">{milestone.year}</div>
                      <div className="text-xl font-semibold text-primary">{milestone.event}</div>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-lg z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold text-primary mb-6">Mission & Values</h2>
            <p className="text-2xl text-text-secondary max-w-3xl mx-auto">
              Our mission is to empower businesses with premium printing solutions that elevate their brand
              and drive success. We believe in quality, innovation, and building lasting partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-text-secondary">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-display font-bold text-primary mb-12 text-center">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center group"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-display font-bold text-primary mb-1">{member.name}</h3>
                <div className="text-text-secondary mb-3">{member.role}</div>
                <p className="text-sm text-text-secondary mb-4">{member.bio}</p>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  <Linkedin className="w-5 h-5 mx-auto" />
                </a>
                <div className="mt-4 text-xs text-text-secondary italic">{member.funFact}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
            Certifications & Awards
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "ISO Certified",
              "Eco-Friendly Certified",
              "Industry Excellence Award 2023",
              "Customer Choice Award",
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-xl p-6 text-center"
              >
                <Award className="w-12 h-12 text-secondary mx-auto mb-3" />
                <div className="font-semibold text-primary">{cert}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Join Our Team
          </h2>
          <p className="text-xl mb-8 opacity-90">
            We&apos;re always looking for talented individuals to join our growing team
          </p>
          <Button href="/contact" size="lg" variant="secondary">
            View Openings
          </Button>
        </div>
      </section>
    </div>
  );
}

