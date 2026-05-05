import { useState, useEffect } from 'react';
import customerService from '../services/customerService';
import CustomerForm from './CustomerForm';
import '../styles/CustomerList.css';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await customerService.getAllCustomers();
      setCustomers(data);
    } catch (error) {
      console.error('Error loading customers:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este cliente?')) {
      try {
        await customerService.deleteCustomer(id);
        loadCustomers();
        alert('Cliente eliminado exitosamente!');
      } catch (error) {
        console.error('Error deleting customer:', error);
        alert('Error al eliminar cliente');
      }
    }
  };

  return (
    <div className="customer-list-container">
      <div className="customer-list-header">
        <h2>Lista de Clientes</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancelar' : 'Nuevo Cliente'}
        </button>
      </div>

      {showCreateForm && (
        <CustomerForm 
          onCustomerSaved={() => {
            setShowCreateForm(false);
            loadCustomers();
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {editingCustomer && (
        <CustomerForm 
          customer={editingCustomer}
          onCustomerSaved={() => {
            setEditingCustomer(null);
            loadCustomers();
          }}
          onCancel={() => setEditingCustomer(null)}
        />
      )}

      <div className="customers-grid">
        {customers.map(customer => (
          <div key={customer.id} className="customer-card">
            <div className="customer-header">
              <h3>{customer.name}</h3>
              <span className="customer-id">#{customer.id}</span>
            </div>

            <div className="customer-content">
              <div className="customer-field">
                <label>Email:</label>
                <p>{customer.email}</p>
              </div>

              {customer.phone && (
                <div className="customer-field">
                  <label>Teléfono:</label>
                  <p>{customer.phone}</p>
                </div>
              )}

              {customer.address && (
                <div className="customer-field">
                  <label>Dirección:</label>
                  <p>{customer.address}</p>
                </div>
              )}

              <div className="customer-stats">
                <span className="stat-item">
                  Equipos: <strong>{customer.equipments?.length || 0}</strong>
                </span>
                <span className="stat-item">
                  Reparaciones: <strong>{customer.repairs?.length || 0}</strong>
                </span>
              </div>
            </div>

            <div className="customer-actions">
              <button 
                className="btn btn-warning btn-sm"
                onClick={() => setEditingCustomer(customer)}
              >
                Editar
              </button>
              <button 
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(customer.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {customers.length === 0 && (
        <div className="no-customers">
          <p>No hay clientes registrados</p>
        </div>
      )}
    </div>
  );
};

export default CustomerList;