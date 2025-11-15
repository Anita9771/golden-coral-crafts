"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-coral-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-coral-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  For generations, we have been dedicated to preserving the art
                  of traditional coral bead craftsmanship. Our journey began
                  with a passion for creating exquisite jewelry that honors
                  cultural heritage while embracing modern elegance.
                </p>
                <p>
                  Each piece in our collection is meticulously handcrafted by
                  skilled artisans who have mastered the delicate art of working
                  with coral, gold, and precious gemstones. We source only the
                  finest materials, ensuring that every bead, every accent, and
                  every detail meets our exacting standards of quality.
                </p>
                <p>
                  From bridal sets that make your special day unforgettable to
                  traditional wear accessories that celebrate your heritage, we
                  create jewelry that tells a story—your story. Our commitment
                  to authenticity, craftsmanship, and customer satisfaction has
                  made us a trusted name in premium coral jewelry.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/coral-story.png"
                alt="Coral Beads Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

