import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 pt-10">

      {/* PREV */}
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="rounded-full"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Prev
      </Button>

      {/* PAGE NUMBERS */}
      <div className="flex items-center gap-2">
        {pages.map((page) => {
          const active = page === currentPage;

          return (
            <Button
              key={page}
              size="sm"
              onClick={() => onPageChange(page)}
              className={`rounded-full w-10 h-10 p-0 ${
                active
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-white text-slate-700 border hover:bg-slate-50"
              }`}
              variant={active ? "default" : "outline"}
            >
              {page}
            </Button>
          );
        })}
      </div>

      {/* NEXT */}
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="rounded-full"
      >
        Next
        <ChevronRight className="h-4 w-4 ml-1" />
      </Button>

    </div>
  );
}