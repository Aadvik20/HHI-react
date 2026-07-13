import { motion } from "framer-motion";
import NewsCard from "./NewsCard";

interface NewsItem {
  id: number;
  year: number;
  title: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
}

interface NewsGridProps {
  data: NewsItem[];
}

export default function NewsGrid({ data }: NewsGridProps) {
  return (
    <section className="space-y-10">

      {/* SECTION HEADER */}
      <div>
        <p className="text-xs font-semibold tracking-[0.3em] text-indigo-600 uppercase">
          Latest Stories
        </p>

        <h2 className="mt-3 text-4xl md:text-5xl font-black text-slate-900">
          Newsletter
        </h2>

        <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500" />
      </div>

      {/* GRID */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className="grid gap-8 sm:grid-cols-1 lg:grid-cols-1"
      >
        
        {data.map((item) => (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <NewsCard {...item} />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}