import axios from 'axios';
import dotenv from 'dotenv';

// Carrega as variáveis do .env
dotenv.config();

// Crie uma instância do Axios

const token = localStorage.getItem('token');
  
console.log(token);

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 10000,
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
});

export default api;
