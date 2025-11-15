import ProductShowcase from "@/components/ProductShowcase";

export const metadata = {
  title: "Coral Beads Gallery | Premium Collection",
  description: "Browse our complete collection of premium coral beads, coral jewelry with gold, gemstones, and traditional pieces.",
};

export default function GalleryPage() {
  return (
    <div className="pt-24">
      <ProductShowcase />
    </div>
  );
}

