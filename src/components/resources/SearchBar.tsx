import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={20}
      />

      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search here..."
        className="h-12 rounded-xl border-slate-300 pl-11 pr-4 shadow-sm focus-visible:ring-1 focus-visible:ring-slate-900"
      />
    </div>
  );
}