import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000"
});


export const getResources = () =>
    api.get("/resources");


export const addResource = (data:any) =>
    api.post("/resources", data);


export const updateResource = (
    id:number,
    data:any
)=>
    api.put(`/resources/${id}`,data);


export const deleteResource = (id:number)=>
    api.delete(`/resources/${id}`);