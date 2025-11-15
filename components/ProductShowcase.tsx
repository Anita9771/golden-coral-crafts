"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/config/constants";

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Classic Coral Bead Set",
    description: "Authentic coral beads in traditional design",
    image: "/images/coral-one.png",
    category: "Classic",
  },
  {
    id: "2",
    name: "Coral with Gold Accents",
    description: "Premium coral beads beautifully decorated with 24K gold",
    image: "/images/coral-two.png",
    category: "Gold",
  },
  {
    id: "3",
    name: "Coral with Gemstones",
    description: "Exquisite coral beads adorned with precious gemstones",
    image: "/images/coral-three.png",
    category: "Gemstones",
  },
  {
    id: "4",
    name: "Bridal Coral Set",
    description: "Luxurious bridal coral bead collection for your special day",
    image: "/images/coral-four.png",
    category: "Bridal",
  },
  {
    id: "5",
    name: "Traditional Wear Accessories",
    description: "Complete traditional jewelry set with coral beads",
    image: "/images/coral-five.png",
    category: "Traditional",
  },
  {
    id: "6",
    name: "Premium Coral Necklace",
    description: "Elegant coral necklace with intricate craftsmanship",
    image: "/images/coral-six.png",
    category: "Necklace",
  },
];

export default function ProductShowcase() {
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

    const elements = document.querySelectorAll(".product-card");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppOrder = (product: Product) => {
    const message = `Hello! I want to buy the ${product.name} shown on your website.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-coral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coral-800 mb-4">
            Our Premium Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our exquisite range of handcrafted coral beads and luxury
            jewelry pieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="product-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <Link href={`/product/${product.id}`}>
                <div className="relative h-64 overflow-hidden cursor-pointer">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-coral-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.category}
                  </div>
                </div>
              </Link>
              <div className="p-6">
                <Link href={`/product/${product.id}`}>
                  <h3 className="text-2xl font-serif font-bold text-coral-800 mb-2 hover:text-coral-600 transition-colors cursor-pointer">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex gap-2">
                  <Link
                    href={`/product/${product.id}`}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold transition-colors text-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleWhatsAppOrder(product)}
                    className="flex-1 bg-coral-600 hover:bg-coral-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
