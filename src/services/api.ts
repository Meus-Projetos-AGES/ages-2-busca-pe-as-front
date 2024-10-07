import axios from 'axios';

console.log(import.meta.env.API_URL);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,  // Acessa a variável de ambiente
  timeout: 10000,
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  },
});

export default api;
