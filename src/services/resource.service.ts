import axios from "axios";

const API_URL = "http://localhost:3000/resources";


export const getResources = () => {
    return axios.get(API_URL);
};


export const getResourcesByCategory = (
    category: string
) => {
    return axios.get(`${API_URL}?category=${category}`);
};


export const addResource = (data: any) => {
    return axios.post(API_URL, data);
};


export const updateResource = (
    id: number,
    data: any
) => {
    return axios.put(`${API_URL}/${id}`, data);
};


export const deleteResource = (
    id: number
) => {
    return axios.delete(`${API_URL}/${id}`);
};