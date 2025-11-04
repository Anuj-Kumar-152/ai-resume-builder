import axios from "axios";

const api = axios.create({
   baseURL: import.meta.env.VITE_BASE_URL, // 👈 capital 'URL'
});

export default api;
