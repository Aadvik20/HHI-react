import { motion } from "framer-motion";
import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

interface ArchiveSidebarProps {
  activeYear: number;
  onYearChange: (year: number) => void;
}

const archiveYears = [
  {
    year: 2026,
    articles: 24,
  },
  {
    year: 2025,
    articles: 41,
  },
  {
    year: 2024,
    articles: 36,
  },
  {
    year: 2023,
    articles: 29,
  },
  {
    year: 2022,
    articles: 18,
  },
];

export default function ArchiveSidebar({
  activeYear,
  onYearChange,
}: ArchiveSidebarProps) {
 

const handleClick = (year: number) => {
  console.log("Clicked Year:", year);
  onYearChange(year);
};

  return (
    <aside className="hidden xl:block sticky top-8 h-fit">

      <motion.div
        initial={{
          opacity: 0,
          x: -30,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
      >
        <Card className="overflow-hidden border-0 bg-white/80 shadow-2xl backdrop-blur">

          <CardHeader className="w-full bg-indigo-100 text-center items-center text-xl py-3.5">

            <h3
              className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100"
            >
              Archive
            </h3>

          </CardHeader>

          <CardContent className="space-y-3 py-6">

            {archiveYears.map((item) => {
              const active = activeYear === item.year;

              return (
                <motion.div
                  key={item.year}
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handleClick(item.year)}
                    className={`group relative h-auto w-full justify-between rounded-sm border p-2 px-3 transition-all duration-300 ${
                      active
                        ? "border-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 hover:text-white text-white shadow-lg"
                        : "border-slate-200 bg-slate-50 hover:border-indigo-200 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">

                      <div
                        className={`rounded-sm p-1 ${
                          active
                            ? "bg-white/20"
                            : "bg-indigo-100"
                        }`}
                      >
                        <CalendarDays
                          className={`h-5 w-5 ${
                            active
                              ? "text-white"
                              : "text-indigo-600"
                          }`}
                        />
                      </div>

                      <div className="text-left">

                        <p className="text-lg font-bold">

                          {item.year}

                        </p>

                        {/* <p
                          className={`text-xs ${
                            active
                              ? "text-indigo-100"
                              : "text-slate-500"
                          }`}
                        >
                          {item.articles} Articles
                        </p> */}

                      </div>

                    </div>

                    <ChevronRight
                      className={`h-5 w-5 transition-transform duration-300 ${
                        active
                          ? "translate-x-1"
                          : "group-hover:translate-x-1"
                      }`}
                    />

                    {active && (
                      <motion.div
                        layoutId="activeYear"
                        className="absolute inset-0 rounded-sm ring-2 ring-white/20"
                      />
                    )}
                  </Button>
                </motion.div>
              );
            })}

          </CardContent>

        </Card>
      </motion.div>

    </aside>
  );
}