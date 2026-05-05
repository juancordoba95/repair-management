import { useState, useEffect } from 'react';
import customerService from '../services/customerService';
import '../styles/Forms.css';

const CustomerForm = ({ customer, onCustomerSaved, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || '',
        email: customer.email || '',
        phone: customer.phone || '',
        address: customer.address || ''
      });
    }
  }, [customer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (customer) {
        await customerService.updateCustomer(customer.id, formData);
      } else {
        await customerService.createCustomer(formData);
      }
      onCustomerSaved();
      alert(`Cliente ${customer ? 'actualizado' : 'creado'} exitosamente!`);
    } catch (error) {
      console.error('Error saving customer:', error);
      alert('Error al guardar cliente');
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">
        {customer ? `Editar Cliente #${customer.id}` : 'Nuevo Cliente'}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Nombre Completo *</label>
          <input 
            type="text"
            className="form-input"
            placeholder="Juan Pérez"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email *</label>
          <input 
            type="email"
            className="form-input"
            placeholder="juan@email.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Teléfono</label>
          <input 
            type="tel"
            className="form-input"
            placeholder="+5491122334455"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Dirección</label>
          <textarea 
            className="form-input"
            placeholder="Av. Siempre Viva 742, Springfield"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            rows="2"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success">
            {customer ? 'Actualizar' : 'Crear'} Cliente
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;