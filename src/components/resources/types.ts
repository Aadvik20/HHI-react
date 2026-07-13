export interface ResourceItem {
  id: number;
  title: string;
  category?: string;
  description: string;
  year: number;
  date: string;
  status?: string;
  latest?: boolean;
  featured?: boolean;
  image?: string;
  pdf?: string;
  coverImageName?: string;
  coverImage?: string;
  pdfFile?: string;
  pdfName?: string;
  file?: string;
}