import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const getCategories = () => axios.get(API_URL + "/categories");
export const addCategory = (category) => axios.post(API_URL + "/categories", category);
export const deleteCategory = (id) => axios.delete(API_URL + "/categories/" + id);