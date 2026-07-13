import GalleryCard from "./EbookCard";

import { type EbookItem } from "@/types/ebook";

interface Props {
  items: EbookItem[];
  onView: (item: EbookItem) => void;
}

export default function GalleryGrid({
  items,
  onView,
}: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

      {items.map((item) => (
        <GalleryCard
          key={item.id}
          item={item}
          onView={onView}
        />
      ))}

    </div>
  );
}