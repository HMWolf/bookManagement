import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const getAuthors = () => axios.get(API_URL + "/authors");

export const addAuthor = (author) => axios.post(API_URL + "/authors", author);

export const deleteAuthor = (id) => axios.delete(API_URL + "/authors/" + id);