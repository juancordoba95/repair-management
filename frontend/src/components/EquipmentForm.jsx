import { useState, useEffect } from 'react';
import equipmentService from '../services/equipmentService';
import customerService from '../services/customerService';
import '../styles/Forms.css';

const EquipmentForm = ({ equipment, onEquipmentSaved, onCancel }) => {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    type: '',
    brand: '',
    model: '',
    customerId: ''
  });

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const customersData = await customerService.getAllCustomers();
        setCustomers(customersData);
      } catch (error) {
        console.error('Error loading customers:', error);
      }
    };
    loadCustomers();
  }, []);

  useEffect(() => {
    if (equipment) {
      setFormData({
        type: equipment.type || '',
        brand: equipment.brand || '',
        model: equipment.model || '',
        customerId: equipment.customer?.id || equipment.customerId || ''
      });
    }
  }, [equipment]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (equipment) {
        await equipmentService.updateEquipment(equipment.id, formData);
      } else {
        await equipmentService.createEquipment(formData);
      }
      onEquipmentSaved();
      alert(`Equipo ${equipment ? 'actualizado' : 'creado'} exitosamente!`);
    } catch (error) {
      console.error('Error saving equipment:', error);
      alert('Error al guardar equipo');
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">
        {equipment ? `Editar Equipo #${equipment.id}` : 'Nuevo Equipo'}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Tipo de Equipo *</label>
          <input 
            type="text"
            className="form-input"
            placeholder="Laptop, Teléfono, Tablet, etc."
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Marca *</label>
          <input 
            type="text"
            className="form-input"
            placeholder="Dell, Samsung, Apple, etc."
            value={formData.brand}
            onChange={(e) => setFormData({...formData, brand: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Modelo *</label>
          <input 
            type="text"
            className="form-input"
            placeholder="XPS 15, Galaxy S23, iPhone 15, etc."
            value={formData.model}
            onChange={(e) => setFormData({...formData, model: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Cliente Asociado</label>
          <select 
            className="form-select"
            value={formData.customerId}
            onChange={(e) => setFormData({...formData, customerId: e.target.value})}
          >
            <option value="">Sin cliente asignado</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.email}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success">
            {equipment ? 'Actualizar' : 'Crear'} Equipo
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

export default EquipmentForm;