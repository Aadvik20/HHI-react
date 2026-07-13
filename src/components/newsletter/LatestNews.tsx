import { motion } from "framer-motion";

import { news } from "@/data/news";
import NewsCard from "./NewsCard";

export default function LatestNews() {
  return (
    <section className="space-y-10">

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <h2 className="text-5xl font-black">

          Latest News

        </h2>

        <p className="mt-4 max-w-xl text-slate-600">

          Stay updated with our latest articles covering
          technology, design, innovation and sustainability.

        </p>

      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-2">

        {news.map((item) => (
          <NewsCard {...item} />
        ))}

      </div>

    </section>
  );
}