import Image from "next/image";

const images = [
  { src: "/k.jpg", span: "row-span-2" },
  { src: "/m.jpg", span: "row-span-1" },
  { src: "/n.jpg", span: "row-span-1" },
  { src: "/c.jpg", span: "row-span-2" },
  { src: "/o.jpg", span: "row-span-1" },
  { src: "/q.jpg", span: "row-span-1" },
   { src: "/r.jpg", span: "row-span-1" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] px-4 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-2">
          Collection
        </p>
        <h1 className="text-3xl font-semibold text-white tracking-tight">
          Gallery
        </h1>
      </div>

      {/* Masonry Grid */}
      <div className="columns-2 sm:columns-3 gap-3 space-y-3 max-w-4xl mx-auto">
        {images.map((img, i) => (
          <div
            key={i}
            className="break-inside-avoid overflow-hidden rounded-2xl group relative cursor-pointer"
          >
            <Image
              src={img.src}
              alt={`Gallery image ${i + 1}`}
              width={400}
              height={i % 3 === 0 ? 550 : 300}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Subtle overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-2xl" />
          </div>
        ))}
      </div>
    </div>
  );
}