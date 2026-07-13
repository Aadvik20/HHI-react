import {
Pagination,
PaginationContent,
PaginationItem,
PaginationLink,
PaginationNext,
PaginationPrevious,
} from "@/components/ui/pagination";

interface Props{
page:number;
totalPages:number;
onPageChange:(page:number)=>void;
}

export default function GalleryPagination({
page,
totalPages,
onPageChange,
}:Props){

return(

<Pagination>

<PaginationContent>

<PaginationItem>

<PaginationPrevious
onClick={()=>{
if(page>1){
onPageChange(page-1)
}
}}
/>

</PaginationItem>

{Array.from({length:totalPages}).map((_,index)=>(

<PaginationItem key={index}>

<PaginationLink

isActive={page===index+1}

onClick={()=>onPageChange(index+1)}
>

{index+1}

</PaginationLink>

</PaginationItem>

))}

<PaginationItem>

<PaginationNext
onClick={()=>{
if(page<totalPages){
onPageChange(page+1)
}
}}
/>

</PaginationItem>

</PaginationContent>

</Pagination>

)

}