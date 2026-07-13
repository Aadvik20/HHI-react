import { Button } from "@/components/ui/button";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Props {
  years: any[];
  selectedYear: number | null;
  onSelect: (year: number | null) => void;
}

const years = [2026, 2025, 2024, 2023, 2022, 2021];

export default function YearSidebar({
  selectedYear,
  onSelect,
}: Props) {
  return (
    <Card className="rounded-3xl p-6 sticky top-24">

      <div className="flex items-center gap-2 mb-6">

        <CalendarDays className="text-primary" />

        <h2 className="font-bold text-xl">
          Years
        </h2>

      </div>

      <div className="space-y-4">

        <Button
          variant={selectedYear === null ? "default" : "outline"}
          className="w-full justify-between rounded-full px-6 py-3"
          onClick={() => onSelect(null)}
        >
          All Years
          <ArrowRight size={16} />
        </Button>

        {years.map((year) => (
          <Button
            key={year}
            variant={selectedYear === year ? "default" : "outline"}
            className="w-full justify-between rounded-full px-6 py-3"
            onClick={() => onSelect(year)}
          >
            {year}

            <ArrowRight size={16} />
          </Button>
        ))}
      </div>
    </Card>
  );
}