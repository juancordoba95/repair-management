import { useState, useEffect } from 'react';
import repairService from '../services/repairService';
import customerService from '../services/customerService';
import equipmentService from '../services/equipmentService';
import '../styles/Forms.css';

const CreateRepairForm = ({ onRepairCreated }) => {
  const [customers, setCustomers] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    diagnosis: '',
    customerId: '',
    equipmentId: '',
    status: 'PENDIENTE',
    entryDate: new Date().toISOString().split('T')[0],
    estimatedTime: '',
    cost: ''
  });

  // Cargar customers y equipments
  useEffect(() => {
    const loadData = async () => {
      try {
        const customersData = await customerService.getAllCustomers();
        const equipmentsData = await equipmentService.getAllEquipments();
        setCustomers(customersData);
        setEquipments(equipmentsData);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await repairService.createRepair(formData);
      setFormData({ 
        description: '',
        diagnosis: '',
        customerId: '',
        equipmentId: '',
        status: 'PENDIENTE',
        entryDate: new Date().toISOString().split('T')[0],
        estimatedTime: '',
        cost: ''
      });
      onRepairCreated();
      alert('Reparación creada exitosamente!');
    } catch (error) {
      console.error('Error creando reparación:', error);
      alert('Error al crear reparación');
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">Crear Nueva Reparación</h3>
      <form onSubmit={handleSubmit}>
        {/* Descripción */}
        <div className="form-group">
          <label className="form-label">Descripción del Problema</label>
          <textarea 
            className="form-input"
            placeholder="Describe el problema reportado por el cliente..." 
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required 
            rows="2"
          />
        </div>

        {/* Diagnóstico */}
        <div className="form-group">
          <label className="form-label">Diagnóstico Técnico</label>
          <textarea 
            className="form-input"
            placeholder="Diagnóstico inicial del técnico..." 
            value={formData.diagnosis}
            onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
            rows="2"
          />
        </div>

        {/* Cliente (select real) */}
        <div className="form-group">
          <label className="form-label">Cliente</label>
          <select 
            className="form-select"
            value={formData.customerId}
            onChange={(e) => setFormData({...formData, customerId: e.target.value})}
            required
          >
            <option value="">Seleccionar Cliente</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.email}
              </option>
            ))}
          </select>
        </div>

        {/* Equipo (select real) */}
        <div className="form-group">
          <label className="form-label">Equipo</label>
          <select 
            className="form-select"
            value={formData.equipmentId}
            onChange={(e) => setFormData({...formData, equipmentId: e.target.value})}
            required
          >
            <option value="">Seleccionar Equipo</option>
            {equipments.map(equipment => (
              <option key={equipment.id} value={equipment.id}>
                {equipment.type} - {equipment.brand} {equipment.model}
              </option>
            ))}
          </select>
        </div>

        {/* Campos nuevos */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Fecha de Ingreso</label>
            <input 
              type="date"
              className="form-input"
              value={formData.entryDate}
              onChange={(e) => setFormData({...formData, entryDate: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tiempo Estimado (horas)</label>
            <input 
              type="number"
              className="form-input"
              placeholder="48"
              value={formData.estimatedTime}
              onChange={(e) => setFormData({...formData, estimatedTime: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Costo Estimado ($)</label>
          <input 
            type="number"
            step="0.01"
            className="form-input"
            placeholder="0.00"
            value={formData.cost}
            onChange={(e) => setFormData({...formData, cost: e.target.value})}
          />
        </div>

        {/* Estado */}
        <div className="form-group">
          <label className="form-label">Estado Inicial</label>
          <select 
            className="form-select"
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="PENDIENTE">Pendiente</option>
            <option value="EN_DIAGNOSTICO">En Diagnóstico</option>
            <option value="EN_REPARACION">En Reparación</option>
            <option value="TERMINADO">Terminado</option>
            <option value="ENTREGADO">Entregado</option>
            <option value="CANCELADO">Cancelado</option>
          </select>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Crear Reparación
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRepairForm;