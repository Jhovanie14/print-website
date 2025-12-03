export interface Service {
  id: number;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  features: string[];
  priceFrom: number;
  turnaround: string;
  popular: boolean;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  priceFrom: number;
  specs: {
    sizes: string[];
    materials: string[];
    finishes: string[];
    colors: string[];
  };
  rating: number;
  reviews: number;
  turnaround: string;
  featured: boolean;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: number;
  category: string;
  featuredImage: string;
  images: string[];
  challenge: string;
  solution: string;
  results: {
    metric1: string;
    metric2: string;
  };
  testimonial: {
    text: string;
    author: string;
    role: string;
  };
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  funFact: string;
}

export const services: Service[] = [
  {
    id: 1,
    slug: "business-cards-stationery",
    name: "Business Cards & Stationery",
    description: "Make a lasting first impression with premium business cards",
    longDescription: "Elevate your professional image with our premium business cards and stationery. We offer a wide range of cardstocks, finishes, and printing techniques to create cards that truly represent your brand. From classic elegance to modern innovation, we have the perfect solution for your business needs.",
    icon: "CreditCard",
    image: "/services/service-1.svg",
    features: ["Premium cardstock options", "Multiple finish options", "Fast 3-5 day turnaround", "Custom designs available", "Bulk pricing available"],
    priceFrom: 49,
    turnaround: "3-5 days",
    popular: true,
  },
  {
    id: 2,
    slug: "marketing-materials",
    name: "Marketing Materials",
    description: "Brochures, flyers, and promotional materials that convert",
    longDescription: "Create impactful marketing materials that drive results. Our comprehensive range includes brochures, flyers, postcards, banners, and more. We combine high-quality printing with strategic design to ensure your marketing materials stand out and deliver ROI.",
    icon: "Megaphone",
    image: "/services/service-2.svg",
    features: ["Multiple formats available", "High-quality color printing", "Custom sizes", "Lamination options", "Rush orders available"],
    priceFrom: 99,
    turnaround: "5-7 days",
    popular: true,
  },
  {
    id: 3,
    slug: "large-format-printing",
    name: "Large Format Printing",
    description: "Banners, posters, and signage that command attention",
    longDescription: "Make a big impact with our large format printing services. Perfect for trade shows, events, retail displays, and outdoor advertising. We use state-of-the-art equipment and premium materials to ensure your large format prints are vibrant, durable, and eye-catching.",
    icon: "Maximize",
    image: "/services/service-3.svg",
    features: ["Up to 10ft wide prints", "Weather-resistant materials", "Indoor and outdoor options", "Mounting services available", "Fast turnaround"],
    priceFrom: 199,
    turnaround: "3-5 days",
    popular: false,
  },
  {
    id: 4,
    slug: "packaging-solutions",
    name: "Packaging Solutions",
    description: "Custom boxes and packaging that protect and impress",
    longDescription: "Your product deserves packaging that matches its quality. We create custom boxes, bags, labels, and packaging solutions that not only protect your products but also enhance the unboxing experience. From eco-friendly options to luxury finishes, we have it all.",
    icon: "Package",
    image: "/services/service-4.svg",
    features: ["Custom sizes and shapes", "Eco-friendly options", "Premium finishes", "Branding integration", "Bulk discounts"],
    priceFrom: 149,
    turnaround: "7-10 days",
    popular: false,
  },
  {
    id: 5,
    slug: "promotional-products",
    name: "Promotional Products",
    description: "Branded merchandise that keeps your name top of mind",
    longDescription: "Extend your brand reach with our promotional products. We offer a wide selection of items including pens, mugs, t-shirts, tote bags, and more. All products can be customized with your logo and branding to create memorable promotional items.",
    icon: "Gift",
    image: "/services/service-5.svg",
    features: ["Wide product selection", "Custom branding", "Bulk pricing", "Fast production", "Quality guarantee"],
    priceFrom: 79,
    turnaround: "5-7 days",
    popular: false,
  },
  {
    id: 6,
    slug: "custom-design-services",
    name: "Custom Design Services",
    description: "Professional design services to bring your vision to life",
    longDescription: "Need help with design? Our team of experienced designers can help you create stunning visuals for all your printing needs. From logo design to complete brand identity, we offer comprehensive design services that complement our printing capabilities.",
    icon: "Palette",
    image: "/services/service-6.svg",
    features: ["Professional designers", "Multiple design styles", "Fast turnaround", "Unlimited revisions", "Print-ready files"],
    priceFrom: 299,
    turnaround: "5-7 days",
    popular: false,
  },
];

export const products: Product[] = [
  {
    id: 1,
    slug: "premium-business-cards",
    name: "Premium Business Cards",
    category: "Business Essentials",
    description: "Professional business cards that stand out with premium cardstock and finishes",
    images: [
      "/products/product-1.svg",
      "/products/product-2.svg",
    ],
    priceFrom: 49,
    specs: {
      sizes: ['3.5" x 2"', '3.5" x 2.5"'],
      materials: ["16pt Cardstock", "18pt Luxury Cardstock", "32pt Premium"],
      finishes: ["Matte", "Gloss", "Uncoated", "Soft Touch"],
      colors: ["Full Color", "B&W", "Spot Color"],
    },
    rating: 4.8,
    reviews: 234,
    turnaround: "3-5 days",
    featured: true,
  },
  {
    id: 2,
    slug: "letterhead-stationery",
    name: "Letterhead & Stationery",
    category: "Business Essentials",
    description: "Professional letterhead and matching stationery sets",
    images: ["/products/product-5.svg"],
    priceFrom: 89,
    specs: {
      sizes: ['8.5" x 11"', 'A4'],
      materials: ["24lb Bond", "28lb Premium", "32lb Cotton"],
      finishes: ["Matte", "Uncoated"],
      colors: ["Full Color", "B&W"],
    },
    rating: 4.7,
    reviews: 156,
    turnaround: "5-7 days",
    featured: true,
  },
  {
    id: 3,
    slug: "tri-fold-brochures",
    name: "Tri-Fold Brochures",
    category: "Marketing Materials",
    description: "Eye-catching tri-fold brochures perfect for marketing campaigns",
    images: ["/products/product-6.svg"],
    priceFrom: 199,
    specs: {
      sizes: ['8.5" x 11"', '11" x 17"'],
      materials: ["100lb Gloss", "100lb Matte", "80lb Uncoated"],
      finishes: ["Gloss", "Matte", "UV Coating"],
      colors: ["Full Color"],
    },
    rating: 4.9,
    reviews: 312,
    turnaround: "5-7 days",
    featured: true,
  },
  {
    id: 4,
    slug: "postcards",
    name: "Postcards",
    category: "Marketing Materials",
    description: "High-quality postcards for direct mail campaigns",
    images: ["/products/product-8.svg"],
    priceFrom: 129,
    specs: {
      sizes: ['4" x 6"', '5" x 7"', '6" x 9"'],
      materials: ["16pt Cardstock", "14pt Premium"],
      finishes: ["Gloss", "Matte"],
      colors: ["Full Color"],
    },
    rating: 4.6,
    reviews: 189,
    turnaround: "3-5 days",
    featured: false,
  },
  {
    id: 5,
    slug: "flyers",
    name: "Flyers",
    category: "Marketing Materials",
    description: "Affordable flyers for events and promotions",
    images: ["/products/product-5.svg"],
    priceFrom: 79,
    specs: {
      sizes: ['8.5" x 11"', '11" x 17"'],
      materials: ["80lb Gloss", "100lb Matte"],
      finishes: ["Gloss", "Matte"],
      colors: ["Full Color", "B&W"],
    },
    rating: 4.5,
    reviews: 267,
    turnaround: "3-5 days",
    featured: false,
  },
  {
    id: 6,
    slug: "banners",
    name: "Vinyl Banners",
    category: "Large Format",
    description: "Durable vinyl banners for indoor and outdoor use",
    images: ["/products/product-6.svg"],
    priceFrom: 149,
    specs: {
      sizes: ['2ft x 4ft', '3ft x 6ft', 'Custom sizes'],
      materials: ["13oz Vinyl", "18oz Premium Vinyl"],
      finishes: ["Matte", "Gloss"],
      colors: ["Full Color"],
    },
    rating: 4.7,
    reviews: 145,
    turnaround: "3-5 days",
    featured: false,
  },
  {
    id: 7,
    slug: "posters",
    name: "Posters",
    category: "Large Format",
    description: "High-resolution posters for events and displays",
    images: ["/products/product-7.svg"],
    priceFrom: 99,
    specs: {
      sizes: ['18" x 24"', '24" x 36"', 'Custom sizes'],
      materials: ["100lb Gloss", "100lb Matte"],
      finishes: ["Gloss", "Matte"],
      colors: ["Full Color"],
    },
    rating: 4.8,
    reviews: 223,
    turnaround: "3-5 days",
    featured: false,
  },
  {
    id: 8,
    slug: "custom-boxes",
    name: "Custom Boxes",
    category: "Packaging",
    description: "Custom printed boxes for product packaging",
    images: ["/products/product-8.svg"],
    priceFrom: 199,
    specs: {
      sizes: ['Custom sizes'],
      materials: ["Cardboard", "Corrugated", "Rigid"],
      finishes: ["Matte", "Gloss", "Uncoated"],
      colors: ["Full Color"],
    },
    rating: 4.9,
    reviews: 178,
    turnaround: "7-10 days",
    featured: true,
  },
  {
    id: 9,
    slug: "product-labels",
    name: "Product Labels",
    category: "Packaging",
    description: "Custom labels for products and packaging",
    images: ["/products/product-9.svg"],
    priceFrom: 89,
    specs: {
      sizes: ['Custom sizes'],
      materials: ["Vinyl", "Paper", "Foil"],
      finishes: ["Gloss", "Matte", "Waterproof"],
      colors: ["Full Color"],
    },
    rating: 4.6,
    reviews: 201,
    turnaround: "5-7 days",
    featured: false,
  },
  {
    id: 10,
    slug: "promotional-pens",
    name: "Promotional Pens",
    category: "Promotional Products",
    description: "Custom branded pens for promotional campaigns",
    images: ["/products/product-7.svg"],
    priceFrom: 79,
    specs: {
      sizes: ['Standard'],
      materials: ["Plastic", "Metal"],
      finishes: ["Custom printing"],
      colors: ["Multiple colors"],
    },
    rating: 4.5,
    reviews: 134,
    turnaround: "5-7 days",
    featured: false,
  },
];

// Generate more products to reach 40+
for (let i = 11; i <= 40; i++) {
  const categories = ["Business Essentials", "Marketing Materials", "Large Format", "Packaging", "Promotional Products"];
  const category = categories[Math.floor(Math.random() * categories.length)];
  products.push({
    id: i,
    slug: `product-${i}`,
    name: `Product ${i}`,
    category,
    description: `High-quality ${category.toLowerCase()} product`,
    images: [`/products/product-${i}.svg`],
    priceFrom: Math.floor(Math.random() * 300) + 50,
    specs: {
      sizes: ['Standard', 'Custom'],
      materials: ["Premium", "Standard"],
      finishes: ["Matte", "Gloss"],
      colors: ["Full Color"],
    },
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 300),
    turnaround: "3-7 days",
    featured: i % 5 === 0,
  });
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    slug: "acme-corp-rebrand",
    title: "Acme Corp Complete Rebrand",
    client: "Acme Corporation",
    industry: "Technology",
    year: 2024,
    category: "Business Stationery",
    featuredImage: "/portfolio/project-1.svg",
    images: [
      "/portfolio/project-1.svg",
      "/portfolio/project-2.svg",
      "/portfolio/project-3.svg",
    ],
    challenge: "Acme Corporation needed a complete rebrand to reflect their innovative approach and modern values.",
    solution: "We created a comprehensive stationery package including business cards, letterhead, and marketing materials with a bold new design.",
    results: {
      metric1: "50% increase in brand recognition",
      metric2: "10,000 cards printed",
    },
    testimonial: {
      text: "The rebrand exceeded our expectations. The quality is outstanding and the design perfectly captures our brand identity.",
      author: "John Doe",
      role: "CEO, Acme Corp",
    },
  },
];

// Generate more portfolio projects
for (let i = 2; i <= 30; i++) {
  const categories = ["Business Stationery", "Marketing Materials", "Packaging", "Large Format"];
  const industries = ["Technology", "Healthcare", "Finance", "Retail", "Education"];
  portfolioProjects.push({
    id: i,
    slug: `project-${i}`,
    title: `Project ${i} - ${categories[Math.floor(Math.random() * categories.length)]}`,
    client: `Client ${i}`,
    industry: industries[Math.floor(Math.random() * industries.length)],
    year: 2023 + (i % 2),
    category: categories[Math.floor(Math.random() * categories.length)],
    featuredImage: `/portfolio/project-${i}.svg`,
    images: [
      `/portfolio/project-${i}.svg`,
      `/portfolio/project-${Math.min(i + 1, 30)}.svg`,
    ],
    challenge: `Client ${i} needed a solution for their ${categories[Math.floor(Math.random() * categories.length)]} needs.`,
    solution: `We delivered a comprehensive solution that exceeded expectations.`,
    results: {
      metric1: `${Math.floor(Math.random() * 50) + 20}% improvement`,
      metric2: `${Math.floor(Math.random() * 10000)} units delivered`,
    },
    testimonial: {
      text: "Outstanding quality and service. Highly recommend!",
      author: `Client ${i} Representative`,
      role: `Director, Client ${i}`,
    },
  });
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechStart Inc.",
    image: "/placeholders/sample-1.svg",
    rating: 5,
    text: "Outstanding quality and lightning-fast delivery! Our marketing materials look absolutely stunning and have received countless compliments.",
    date: "2024-01-15",
    verified: true,
  },
];

// Generate more testimonials
for (let i = 2; i <= 20; i++) {
  testimonials.push({
    id: i,
    name: `Testimonial ${i} Name`,
    role: "Director",
    company: `Company ${i}`,
    image: `/placeholders/sample-${(i % 12) + 1}.svg`,
    rating: 4 + Math.floor(Math.random() * 2),
    text: `Excellent service and quality. Highly recommend for all printing needs.`,
    date: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    verified: Math.random() > 0.3,
  });
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Michael Chen",
    role: "Founder & CEO",
    bio: "20+ years in printing industry. Passionate about delivering excellence.",
    image: "/placeholders/sample-1.svg",
    linkedin: "https://linkedin.com/in/michaelchen",
    funFact: "Coffee enthusiast ☕",
  },
  {
    id: 2,
    name: "Emily Rodriguez",
    role: "Creative Director",
    bio: "Award-winning designer with expertise in brand identity.",
    image: "/placeholders/sample-2.svg",
    linkedin: "https://linkedin.com/in/emilyrodriguez",
    funFact: "Loves typography and calligraphy ✍️",
  },
  {
    id: 3,
    name: "David Kim",
    role: "Operations Manager",
    bio: "Ensures smooth operations and customer satisfaction.",
    image: "/placeholders/sample-3.svg",
    linkedin: "https://linkedin.com/in/davidkim",
    funFact: "Avid photographer 📸",
  },
  {
    id: 4,
    name: "Jessica Martinez",
    role: "Sales Director",
    bio: "Building relationships and driving growth.",
    image: "/placeholders/sample-4.svg",
    linkedin: "https://linkedin.com/in/jessicamartinez",
    funFact: "Yoga instructor in free time 🧘",
  },
  {
    id: 5,
    name: "Robert Taylor",
    role: "Production Manager",
    bio: "Expert in print production and quality control.",
    image: "/placeholders/sample-1.svg",
    linkedin: "https://linkedin.com/in/roberttaylor",
    funFact: "Collects vintage printing equipment 🖨️",
  },
  {
    id: 6,
    name: "Amanda Wilson",
    role: "Customer Success Manager",
    bio: "Dedicated to ensuring every customer is delighted.",
    image: "/placeholders/sample-2.svg",
    linkedin: "https://linkedin.com/in/amandawilson",
    funFact: "Plant parent 🌱",
  },
  {
    id: 7,
    name: "James Anderson",
    role: "Lead Designer",
    bio: "Creating stunning visuals that tell your story.",
    image: "/placeholders/sample-3.svg",
    linkedin: "https://linkedin.com/in/jamesanderson",
    funFact: "Guitar player 🎸",
  },
  {
    id: 8,
    name: "Lisa Thompson",
    role: "Quality Assurance Lead",
    bio: "Ensuring every print meets our high standards.",
    image: "/placeholders/sample-4.svg",
    linkedin: "https://linkedin.com/in/lisathompson",
    funFact: "Bookworm 📚",
  },
];

