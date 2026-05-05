import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getAllCustomers = () => {
  return api.get('/customers').then(response => response.data);
};

const createCustomer = (customerData) => {
  return api.post('/customers', customerData).then(response => response.data);
};

const updateCustomer = (id, customerData) => {
  return api.put(`/customers/${id}`, customerData).then(response => response.data);
};

const deleteCustomer = (id) => {
  return api.delete(`/customers/${id}`);
};

const customerService = {
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer
};

export default customerService;