import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:44396/Api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;