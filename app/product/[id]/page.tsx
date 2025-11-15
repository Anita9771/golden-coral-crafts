"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { WHATSAPP_NUMBER } from "@/config/constants";

const products: Record<
  string,
  {
    id: string;
    name: string;
    description: string;
    fullDescription: string;
    image: string;
    category: string;
    features: string[];
  }
> = {
  "1": {
    id: "1",
    name: "Classic Coral Bead Set",
    description: "Authentic coral beads in traditional design",
    fullDescription:
      "This exquisite classic coral bead set features authentic coral beads handpicked for their quality and beauty. Each bead is carefully selected and strung together to create a timeless piece that honors traditional craftsmanship. Perfect for everyday wear or special occasions.",
    image: "/images/coral-one.png",
    category: "Classic",
    features: [
      "100% Authentic Coral",
      "Handcrafted",
      "Traditional Design",
      "Premium Quality",
    ],
  },
  "2": {
    id: "2",
    name: "Coral with Gold Accents",
    description: "Premium coral beads beautifully decorated with 24K gold",
    fullDescription:
      "Luxury meets tradition in this stunning coral bead set adorned with 24K gold accents. Each piece is meticulously crafted by skilled artisans, combining the natural beauty of coral with the elegance of gold. A perfect statement piece for weddings and special celebrations.",
    image: "/images/coral-two.png",
    category: "Gold",
    features: [
      "24K Gold Accents",
      "Premium Coral",
      "Handcrafted",
      "Luxury Design",
    ],
  },
  "3": {
    id: "3",
    name: "Coral with Gemstones",
    description: "Exquisite coral beads adorned with precious gemstones",
    fullDescription:
      "Experience the ultimate in luxury with our coral beads enhanced by precious gemstones. Each piece is a work of art, featuring carefully selected gemstones that complement the natural coral. This collection represents the pinnacle of traditional jewelry craftsmanship.",
    image: "/images/coral-three.png",
    category: "Gemstones",
    features: [
      "Precious Gemstones",
      "Authentic Coral",
      "Exquisite Craftsmanship",
      "Unique Design",
    ],
  },
  "4": {
    id: "4",
    name: "Bridal Coral Set",
    description: "Luxurious bridal coral bead collection for your special day",
    fullDescription:
      "Make your wedding day unforgettable with our luxurious bridal coral set. This complete collection includes matching pieces designed to create a cohesive, elegant look. Each piece is crafted with attention to detail, ensuring you look stunning on your special day.",
    image: "/images/coral-four.png",
    category: "Bridal",
    features: [
      "Complete Bridal Set",
      "Matching Pieces",
      "Luxury Design",
      "Wedding Ready",
    ],
  },
  "5": {
    id: "5",
    name: "Traditional Wear Accessories",
    description: "Complete traditional jewelry set with coral beads",
    fullDescription:
      "Complete your traditional look with our comprehensive collection of coral bead accessories. This set includes all the essential pieces needed to create an authentic traditional ensemble. Perfect for festivals, ceremonies, and cultural celebrations.",
    image: "/images/coral-five.png",
    category: "Traditional",
    features: [
      "Complete Set",
      "Traditional Design",
      "Cultural Heritage",
      "Festival Ready",
    ],
  },
  "6": {
    id: "6",
    name: "Premium Coral Necklace",
    description: "Elegant coral necklace with intricate craftsmanship",
    fullDescription:
      "This elegant coral necklace showcases the finest craftsmanship and attention to detail. Each bead is carefully selected and arranged to create a piece that is both timeless and modern. A perfect addition to any jewelry collection.",
    image: "/images/coral-six.png",
    category: "Necklace",
    features: [
      "Elegant Design",
      "Intricate Craftsmanship",
      "Premium Quality",
      "Versatile Style",
    ],
  },
};

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;
  const product = products[productId];

  const handleWhatsAppOrder = () => {
    if (!product) return;
    const message = `Hello! I want to buy the ${product.name} shown on your website.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  if (!product) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-coral-800 mb-4">
            Product Not Found
          </h1>
          <a href="/gallery" className="text-coral-600 hover:text-coral-700">
            Return to Gallery
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-coral-50">
      <div className="container mx-auto px-4 py-12">
        {/* Back Navigation Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-coral-700 hover:text-coral-800 transition-colors group mb-8"
          aria-label="Go back"
        >
          <svg
            className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="font-semibold hidden sm:inline">Back</span>
        </button>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative h-96 lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="mb-4">
                <span className="bg-coral-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-coral-800 mb-4">
                {product.name}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {product.description}
              </p>
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-coral-800 mb-4">
                  Features
                </h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <svg
                        className="w-5 h-5 text-coral-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-bold text-coral-800 mb-4">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
