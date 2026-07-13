import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

type GalleryItem = {
    id: number;
    src: string;
    title: string;
    desc: string;
    category: string;
};

const galleryData: GalleryItem[] = [
    {
        id: 0,
        src: "/gallery/gallery5.JPG",
        title: "Image Heading",
        desc: "Description",
        category: "image",
    },
    {
        id: 1,
        src: "/gallery/gallery.jpg",
        title: "Image Heading",
        desc: "Description",
        category: "Image",
    },
    {
        id: 2,
        src: "/gallery/gallery3.JPG",
        title: "Image Heading",
        desc: "Description",
        category: "Nature",
    },
    {
        id: 3,
        src: "/gallery/gallery4.JPG",
        title: "Image Heading",
        desc: "Description",
        category: "Food",
    },
    {
        id: 4,
        src: "/gallery/gallery10.jpg",
        title: "Image Heading",
        desc: "Description",
        category: "Nature",
    },
    {
        id: 5,
        src: "/gallery/gallery7.jpg",
        title: "Image Heading",
        desc: "Description",
        category: "Lifestyle",
    },
];

export default function Gallery() {
    const [filter, setFilter] = useState("All");
    
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const filtered =
        filter === "All"
            ? galleryData
            : galleryData.filter((item) => item.category === filter);
            const previewImages = filtered.slice(0, 6);

    const openLightbox = (index: number) => {
        setActiveIndex(index);
    };

    const closeLightbox = () => {
        setActiveIndex(null);
    };

    const next = () => {
        if (activeIndex === null) return;
        setActiveIndex((activeIndex + 1) % filtered.length);
    };

    const prev = () => {
        if (activeIndex === null) return;
        setActiveIndex(
            (activeIndex - 1 + filtered.length) % filtered.length
        );
    };

    return (
        <section>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full py-12">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-4xl lg:text-5xl font-bold">Photo Gallery</h2>
                        <div className="w-16 h-1 bg-orange-400 mx-auto mt-2" />
                    </div>

                    {/* Filters */}
                    <div className="justify-center hidden gap-3 mb-6 flex-wrap">
                        {["All", "Nature", "Urban", "Food", "Lifestyle"].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-1 rounded-full border text-sm transition ${filter === cat
                                    ? "bg-black text-white"
                                    : "bg-white text-black"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
                        {previewImages.map((item, index) => (
                            <div
                                key={item.id}
                                className="border border-[#e8e6e0] rounded-xl overflow-hidden cursor-pointer group"
                                onClick={() => openLightbox(index)}
                            >
                                <div className="overflow-hidden shadow-md">
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                                    />
                                </div>

                                {/* <div className="px-3 py-2.5 border-t border-slate-200">
                                    <h3 className="font-medium">{item.title}</h3>
                                    <p className="text-sm text-gray-500">{item.desc}</p>
                                </div> */}
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex justify-center">
                        <Button
                            asChild
                            className="bg-[#0A1F44] hover:bg-[#16356f] text-white px-8 py-6 rounded-lg"
                        >
                            <Link to="/gallery">
                                View All Gallery
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                    {/* Lightbox */}
                    {activeIndex !== null && (
                        <div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            onClick={closeLightbox}
                        >
                            <div
                                className="relative max-w-4xl w-full p-4 bg-white"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <img
                                    src={filtered[activeIndex].src}
                                    className="w-full max-h-[80vh] object-contain rounded-lg"
                                />

                                <h3 className="text-white text-center mt-3">
                                    {filtered[activeIndex].title}
                                </h3>

                                {/* <p className="text-gray-300 text-center text-sm">
                                    {filtered[activeIndex].desc}
                                </p> */}

                                {/* Controls */}
                                <button
                                    onClick={prev}
                                    className="absolute left-0 top-1/2 text-white text-3xl px-4"
                                >
                                    ‹
                                </button>

                                <button
                                    onClick={next}
                                    className="absolute right-0 top-1/2 text-white text-3xl px-4"
                                >
                                    ›
                                </button>

                                <button
                                    onClick={closeLightbox}
                                    className="absolute top-0 right-2 text-black text-xl"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>

    );
}