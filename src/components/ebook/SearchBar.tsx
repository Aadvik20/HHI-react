import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-4 top-3 h-5 w-5 text-muted-foreground" />

      <Input
        placeholder="Search..."
        className="pl-11 h-12 rounded-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}