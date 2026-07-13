import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({
    
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  useEffect(() => {
  if (page > totalPages && totalPages > 0) {
    onChange(1);
  }
}, [page, totalPages]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">

      <Button
        variant="outline"
        size="icon"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {pages.map((number) => (
        <Button
          key={number}
          variant={page === number ? "default" : "outline"}
          onClick={() => onChange(number)}
          className={
            page === number
              ? "bg-slate-900 hover:bg-slate-800"
              : ""
          }
        >
          {number}
        </Button>
      ))}

      <Button
        variant="outline"
        size="icon"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

    </div>
  );
}