import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5001', // local
  // baseURL: 'http://http://3.27.39.204/', // live
  headers: { 'Content-Type': 'application/json' },
});



export default axiosInstance;
