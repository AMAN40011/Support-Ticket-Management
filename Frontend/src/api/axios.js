import axios from "axios";
console.log("VITE API URL:", import.meta.env.VITE_API_URL);
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true
});

export default API;