import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Radio } from "lucide-react";

interface WireItem {
  id: number;
  title: string;
  time: string;
  category: string;
}

interface LatestWireProps {
  data: WireItem[];
}

export default function LatestWire({ data }: LatestWireProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;

    const container = scrollRef.current;

    if (!container) return;

    const interval = setInterval(() => {
      container.scrollTop += 1;

      if (
        container.scrollTop >=
        container.scrollHeight - container.clientHeight
      ) {
        container.scrollTop = 0;
      }
    }, 25);

    return () => clearInterval(interval);
  }, [pause]);

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-red-600">
            Breaking Wire
          </p>

          <h2 className="mt-2 text-3xl font-black text-slate-900">
            Latest Updates
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-red-50 px-4 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>

            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600"></span>
          </span>

          <span className="text-xs font-semibold text-red-600">
            LIVE
          </span>
        </div>
      </div>

      {/* CARD */}
      <Card className="overflow-hidden border-0 bg-white shadow-md">
        <div
          ref={scrollRef}
          onMouseEnter={() => setPause(true)}
          onMouseLeave={() => setPause(false)}
          className="h-[420px] overflow-y-auto p-6 scrollbar-hide"
        >
          <div className="space-y-5">
            {[...data, ...data].map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="group flex items-start justify-between gap-4 rounded-2xl p-4 transition hover:bg-slate-50"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-indigo-100 text-indigo-700">
                      {item.category}
                    </Badge>

                    <span className="text-xs text-slate-400">
                      {item.time}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-800 transition group-hover:text-indigo-600">
                    {item.title}
                  </p>
                </div>

                <Radio className="mt-1 h-4 w-4 text-red-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}