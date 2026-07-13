import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  CalendarDays,
  Download,
  FileText,
  ImageIcon,
} from "lucide-react";

import { type EbookItem } from "@/types/ebook";

interface Props {
  item: EbookItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function GalleryDialog({
  item,
  open,
  onOpenChange,
}: Props) {
  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl rounded-3xl p-0 overflow-hidden">

        <div className="grid md:grid-cols-2">

          {/* Left */}

          <div className="bg-muted">

            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
            />

          </div>

          {/* Right */}

          <div className="p-8 flex flex-col">

            <DialogHeader>

              <DialogTitle className="text-3xl">

                {item.title}

              </DialogTitle>

            </DialogHeader>

            <div className="mt-5 flex items-center gap-3">

              <Badge>

                {item.type === "pdf" ? (
                  <>
                    <FileText className="mr-1 h-4 w-4" />
                    PDF
                  </>
                ) : (
                  <>
                    <ImageIcon className="mr-1 h-4 w-4" />
                    Image
                  </>
                )}

              </Badge>

              <Badge variant="outline">

                {item.year}

              </Badge>

            </div>

            <div className="mt-5 flex items-center text-muted-foreground">

              <CalendarDays className="mr-2 h-4 w-4" />

              {item.date}

            </div>

            <p className="mt-6 leading-7 text-muted-foreground">

              {item.description}

            </p>

            <div className="mt-auto pt-10">

              {item.type === "pdf" && item.pdf && (
                <Button
                  asChild
                  className="w-full rounded-full"
                >
                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="mr-2 h-4 w-4" />

                    Download PDF
                  </a>
                </Button>
              )}

            </div>

          </div>

        </div>

      </DialogContent>
    </Dialog>
  );
}