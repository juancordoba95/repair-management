import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getAllEquipments = () => {
  return api.get('/equipments').then(response => response.data);
};

const createEquipment = (equipmentData) => {
  return api.post('/equipments', equipmentData).then(response => response.data);
};

const updateEquipment = (id, equipmentData) => {
  return api.put(`/equipments/${id}`, equipmentData).then(response => response.data);
};

const deleteEquipment = (id) => {
  return api.delete(`/equipments/${id}`);
};

const equipmentService = {
  getAllEquipments,
  createEquipment,
  updateEquipment,
  deleteEquipment
};

export default equipmentService;