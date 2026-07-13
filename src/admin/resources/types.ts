// export interface Resource {
//   id: number;
//   title: string;
//   category: "Journal" | "Newsletter" | "Presentation";
//   year: number;
//   date: string;
//   status: "Published" | "Draft";
//   image: string;
//   pdf: string;
// }


export interface Resource {
    id: number;
    title: string;
    category: string;
    description: string;
    year: number;
    date: string;
    status: string;
    type: "image" | "pdf";
    file: string;
    coverImage: string;
    pdfFile: string;
    image:string,
    pdf:string
}