import { motion } from "framer-motion";
import EbookPage from "@/components/ebook/EbookPage";

export default function GalleryHero() {
  return (
    <section className="relative overflow-hidden pb-12">
      <div className="relative h-60 md:h-60 overflow-hidden">
        <img
          src="/gallery/inner_banner.png"
          alt="Heavy Haul Railway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/20 bg-opacity-10" />
      </div>
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="container">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 pt-10 pb-5">
          E-Book
        </h1>
        <div className="h-1 bg-blue-900 mb-6"></div>
        <EbookPage />
        </div>
      </motion.div>
    </section>
  );
}