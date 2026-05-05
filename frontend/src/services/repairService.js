import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getAllRepairs = () => {
  return api.get('/repairs').then(response => response.data);
};

const createRepair = (repairData) => {
  return api.post('/repairs', repairData).then(response => response.data);
};

const updateRepair = (id, repairData) => {
  return api.put(`/repairs/${id}`, repairData).then(response => response.data);
};

const deleteRepair = (id) => {
  return api.delete(`/repairs/${id}`);
};

const repairService = {
  getAllRepairs,
  createRepair,
  updateRepair,
  deleteRepair
};

export default repairService;