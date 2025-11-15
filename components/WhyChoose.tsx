"use client";

import { useEffect } from "react";

const features = [
  {
    icon: "✓",
    title: "100% Authentic",
    description: "Genuine coral beads sourced from trusted suppliers, verified for authenticity and quality.",
  },
  {
    icon: "✨",
    title: "Expert Craftsmanship",
    description: "Handcrafted by skilled artisans with decades of experience in traditional jewelry making.",
  },
  {
    icon: "💎",
    title: "Premium Quality",
    description: "Only the finest materials including 24K gold, precious gemstones, and premium coral.",
  },
  {
    icon: "🏆",
    title: "Cultural Heritage",
    description: "Each piece reflects rich cultural traditions and timeless elegance passed down through generations.",
  },
];

export default function WhyChoose() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".feature-card");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-coral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coral-800 mb-4">
            Why Choose Our Coral Beads
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We are committed to delivering excellence in every piece
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-5xl mb-4 text-coral-600">{feature.icon}</div>
              <h3 className="text-2xl font-serif font-bold text-coral-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

