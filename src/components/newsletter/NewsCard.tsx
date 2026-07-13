import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface NewsCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
  onClick?: () => void;
}

export default function NewsCard({
  title,
  description,
  image,
  category,
  readTime,
  onClick,
}: NewsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
    >
      <Card
        onClick={onClick}
        className="group overflow-hidden border-0 bg-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
      >
        {/* IMAGE */}
        <div className="relative h-50 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* CATEGORY */}
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/90 text-black hover:bg-white">
              {category}
            </Badge>
          </div>

          {/* READ TIME */}
          <div className="absolute top-4 right-4">
            <Badge className="bg-black/60 text-white backdrop-blur-md">
              {readTime}
            </Badge>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl md:text-2xl font-bold leading-snug text-slate-900 group-hover:text-indigo-600 transition">
            {title}
          </h3>

          <p className="text-sm text-slate-500 leading-6 line-clamp-3">
            {description}
          </p>

          {/* CTA */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400">
              Read full story
            </span>

            <Button
              size="sm"
              className="rounded-full bg-slate-900 text-white hover:bg-indigo-600"
            >
              Read
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}