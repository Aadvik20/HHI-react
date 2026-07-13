export interface EbookItem {
  id: number;
  title: string;
  description: string;
  image: string;
  year: number;
  date: string;
  type: "image" | "pdf";
  pdf?: string;
  pdfUrl?: string;

  featured?: boolean;
  latest?: boolean;
}