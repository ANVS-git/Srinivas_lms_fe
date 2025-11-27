import axios from "axios";

//It creates an Axios instance
const API = axios.create({
   baseURL: "http://localhost:8192", 
  //  baseURL: "http://lms-app:8192",     //inside docker , we should use container name to communicate b/w containers    
 //  baseURL: "/api",   // ALL backend requests go via Nginx
});

// It will attach JWT token if present   
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});




 export default API;