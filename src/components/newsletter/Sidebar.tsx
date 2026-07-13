import { CalendarDays, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const years = [2026, 2025, 2024, 2023, 2022];

export default function Sidebar() {
  const currentYear = new Date().getFullYear();

  const [activeYear, setActiveYear] = useState(
    years.includes(currentYear) ? currentYear : years[0]
  );

  return (
    <aside className="sticky top-8 h-fit hidden lg:block">

      <div className="rounded-[32px] border border-slate-200 bg-white/80 backdrop-blur-xl p-6 shadow-xl">

        <div className="mb-8">

          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
            Archive
          </span>

          <h2 className="mt-3 text-3xl font-black">
            Explore Editions
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Browse articles by year
          </p>

        </div>

        <div className="space-y-3">

          {years.map((year) => {

            const active = activeYear === year;

            return (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={cn(
                  "group flex w-full items-center justify-between rounded-2xl border p-4 transition-all duration-300",

                  active
                    ? "border-indigo-500 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 scale-[1.03]"
                    : "border-transparent bg-slate-50 hover:bg-white hover:border-slate-200 hover:shadow-md"
                )}
              >
                <div className="flex items-center gap-3">

                  <div
                    className={cn(
                      "rounded-xl p-2",

                      active
                        ? "bg-white/20"
                        : "bg-indigo-100"
                    )}
                  >
                    <CalendarDays
                      className={cn(
                        "h-5 w-5",

                        active
                          ? "text-white"
                          : "text-indigo-600"
                      )}
                    />
                  </div>

                  <span className="font-semibold">
                    {year}
                  </span>

                </div>

                <ChevronRight
                  className={cn(
                    "transition",

                    active && "translate-x-1"
                  )}
                />

              </button>
            );
          })}

        </div>

      </div>

    </aside>
  );
}