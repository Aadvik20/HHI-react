import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/gallery/aboutus.jpg",
  "/gallery/gallery.jpg",
  "/gallery/gallery2.jpg",
  "/gallery/gallery3.JPG",
  "/gallery/gallery4.JPG",
  "/gallery/gallery5.JPG",
  "/gallery/gallery6.JPG",
  "/gallery/gallery7.jpg",
  "/gallery/gallery8.jpg",
  "/gallery/gallery9.jpg",
  "/gallery/gallery10.jpg",
  "/gallery/gallery11.jpg",
  "/gallery/gallery12.png",
  "/gallery/gallery13.jpg",
  "/gallery/gallery14.jpg",
  "/gallery/gallery15.jpg",
  "/gallery/gallery16.JPG",
  "/gallery/gallery17.jpg",
];

export default function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = () => setSelected(null);

  const next = () => {
    if (selected === null) return;
    setSelected((selected + 1) % images.length);
  };

  const prev = () => {
    if (selected === null) return;
    setSelected((selected - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selected === null) return;

      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [selected]);

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">
            Photo Gallery
          </h1>

          <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelected(index)}
              className="overflow-hidden rounded-xl cursor-pointer shadow hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image}
                alt=""
                className="w-full h-64 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>

      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-5 right-5 text-white"
          >
            <X size={35} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-5 text-white bg-white/20 p-3 rounded-full hover:bg-white/30"
          >
            <ChevronLeft size={35} />
          </button>

          <img
            src={images[selected]}
            alt=""
            className="max-w-[90%] max-h-[85vh] rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-5 text-white bg-white/20 p-3 rounded-full hover:bg-white/30"
          >
            <ChevronRight size={35} />
          </button>
        </div>
      )}
    </section>
  );
}