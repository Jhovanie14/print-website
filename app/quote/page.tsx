"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Upload, ArrowRight, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export default function QuotePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    productCategory: "",
    quantity: 100,
    size: "",
    material: "",
    color: "",
    finish: "",
    rushOrder: false,
    designFiles: [] as File[],
    needDesignHelp: false,
    instructions: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    contactTime: "",
  });

  const steps = [
    { number: 1, title: "What do you need?" },
    { number: 2, title: "Specifications" },
    { number: 3, title: "Design & Details" },
    { number: 4, title: "Contact Info" },
  ];

  const calculatePrice = () => {
    const basePrice = 100; // Base price calculation
    const quantity = formData.quantity || 100;
    const bulkDiscount = quantity >= 1000 ? 0.2 : quantity >= 500 ? 0.15 : quantity >= 100 ? 0.1 : 0;
    const rushFee = formData.rushOrder ? 1.5 : 1;
    return basePrice * quantity * (1 - bulkDiscount) * rushFee;
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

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
          <Breadcrumbs items={[{ label: "Get Quote" }]} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="hero-title text-white mb-6 drop-shadow-2xl">
              Get Your Free Quote
            </h1>
            <p className="hero-subtitle text-white/90 max-w-3xl mx-auto mb-8">
              Fill out the form below and we&apos;ll send you a detailed quote within 2 hours
            </p>
            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                        currentStep >= step.number
                          ? "bg-secondary text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {currentStep > step.number ? <Check className="w-6 h-6" /> : step.number}
                    </div>
                    <div className="text-xs mt-2 text-text-secondary hidden sm:block">{step.title}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-1 w-16 ${
                        currentStep > step.number ? "bg-secondary" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Steps */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                  >
                    <h2 className="text-3xl font-display font-bold text-primary mb-6">What do you need?</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      {[
                        "Business Cards",
                        "Brochures",
                        "Flyers",
                        "Posters",
                        "Packaging",
                        "Other",
                      ].map((category) => (
                        <button
                          key={category}
                          onClick={() => setFormData({ ...formData, productCategory: category })}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            formData.productCategory === category
                              ? "border-secondary bg-secondary/10"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                    {formData.productCategory === "Other" && (
                      <textarea
                        placeholder="Describe what you need..."
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                        rows={3}
                      />
                    )}
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                  >
                    <h2 className="text-3xl font-display font-bold text-primary mb-6">Specifications</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Quantity</label>
                        <input
                          type="number"
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Size</label>
                        <select
                          value={formData.size}
                          onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                        >
                          <option value="">Select size</option>
                          <option value="standard">Standard</option>
                          <option value="custom">Custom</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Material</label>
                        <select
                          value={formData.material}
                          onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                        >
                          <option value="">Select material</option>
                          <option value="cardstock">Cardstock</option>
                          <option value="premium">Premium</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="rush"
                          checked={formData.rushOrder}
                          onChange={(e) => setFormData({ ...formData, rushOrder: e.target.checked })}
                          className="w-5 h-5"
                        />
                        <label htmlFor="rush" className="text-text-primary">
                          Rush order (50% surcharge)
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                  >
                    <h2 className="text-3xl font-display font-bold text-primary mb-6">Design & Details</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Upload Design Files</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-secondary transition-colors cursor-pointer">
                          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <div className="text-text-secondary">Click to upload or drag and drop</div>
                          <div className="text-sm text-text-secondary mt-2">PDF, PNG, JPG up to 10MB</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="designHelp"
                          checked={formData.needDesignHelp}
                          onChange={(e) => setFormData({ ...formData, needDesignHelp: e.target.checked })}
                          className="w-5 h-5"
                        />
                        <label htmlFor="designHelp" className="text-text-primary">
                          I need design help
                        </label>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Additional Instructions</label>
                        <textarea
                          value={formData.instructions}
                          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          placeholder="Any special requirements or notes..."
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                  >
                    <h2 className="text-3xl font-display font-bold text-primary mb-6">Contact Information</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-primary mb-2">Name *</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-primary mb-2">Email *</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-primary mb-2">Phone *</label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-primary mb-2">Company</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-primary mb-2">Delivery Address</label>
                        <textarea
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  onClick={prevStep}
                  variant="outline"
                  type="button"
                  className={currentStep === 1 ? "opacity-50 cursor-not-allowed" : ""}
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Previous
                </Button>
                {currentStep < 4 ? (
                  <Button onClick={nextStep} variant="primary">
                    Next
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                ) : (
                  <Button variant="primary" size="lg">
                    Submit Quote Request
                  </Button>
                )}
              </div>
            </div>

            {/* Price Estimate Sidebar */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-gradient-to-br from-secondary to-accent rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-display font-bold mb-6">Price Estimate</h3>
                <div className="text-5xl font-bold mb-4">{formatPrice(calculatePrice())}</div>
                {formData.quantity >= 100 && (
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-4">
                    <div className="text-sm opacity-90 mb-1">Bulk Discount</div>
                    <div className="text-xl font-semibold">
                      Save {formData.quantity >= 1000 ? "20" : formData.quantity >= 500 ? "15" : "10"}%
                    </div>
                  </div>
                )}
                <div className="text-sm opacity-90 mb-6">
                  * Final price may vary based on specifications
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="opacity-90">Quantity:</span>
                    <span className="font-semibold">{formData.quantity || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-90">Estimated Delivery:</span>
                    <span className="font-semibold">{formData.rushOrder ? "2-3 days" : "5-7 days"}</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 mt-6">
                <h4 className="font-semibold text-primary mb-4">What happens next?</h4>
                <div className="space-y-3 text-sm text-text-secondary">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span>We&apos;ll review your request within 2 hours</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span>You&apos;ll receive a detailed quote via email</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span>Our team will answer any questions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

