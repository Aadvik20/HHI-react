import { z } from "zod";

export const resourceSchema = z.object({

  category: z.string().min(1, "Category is required"),

  title: z.string().min(3, "Title is required"),

  description: z.string().min(10, "Description is required"),

  year: z.string().min(4),

  date: z.string(),

  status: z.string(),

  // Cover Image
  coverImageName: z.string().optional(),

  // Cover Image
  coverImage: z.string().optional(),

  // PDF
  pdfFile: z.string().optional(),

  // PDF Name
  pdfName: z.string().optional(),

  type: z.enum([
    "image",
    "pdf"
  ]).optional(),

});

export type ResourceFormValues = z.infer<typeof resourceSchema>;