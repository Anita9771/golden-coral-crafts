"use client";

import { useEffect } from "react";

const testimonials = [
  {
    name: "Godstime Onyekwere",
    location: "Lagos, Nigeria",
    rating: 5,
    text: "Absolutely stunning coral beads! The craftsmanship is exceptional and the gold accents are beautiful. Received so many compliments on my wedding day!",
  },
  {
    name: "Angela Godwin",
    location: "Delta, Nigeria",
    rating: 5,
    text: "I ordered a bridal set and it exceeded all my expectations. The quality is premium and the service was excellent. Highly recommend!",
  },
  {
    name: "Christy Ajanku",
    location: "PHC, Nigeria",
    rating: 5,
    text: "The coral beads with gemstones are exquisite. The attention to detail is remarkable. This is truly luxury jewelry at its finest.",
  },
  {
    name: "Teddy",
    location: "Abuja, Nigeria",
    rating: 5,
    text: "Beautiful traditional pieces that honor our culture. The coral quality is authentic and the design is timeless. Will definitely order again!",
  },
];

export default function Testimonials() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".testimonial-card");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coral-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real reviews from satisfied customers who love our coral beads
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card bg-gradient-to-br from-coral-50 to-gold-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-semibold text-coral-800">
                  {testimonial.name}
                </p>
                <p className="text-gray-500 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
