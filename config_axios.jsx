import axios from "axios";

// cria uma instância do Axios apontando para o backend (Express)
export const inAxios = axios.create({
  baseURL: "http://localhost:3001/", // <- backend
  headers: {
    "Content-Type": "application/json",
  },
});
