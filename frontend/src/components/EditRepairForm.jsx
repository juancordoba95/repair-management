import { useState, useEffect } from 'react';
import repairService from '../services/repairService';
import customerService from '../services/customerService';
import equipmentService from '../services/equipmentService';
import '../styles/Forms.css';

const EditRepairForm = ({ repair, onRepairUpdated, onCancel }) => {
  const [customers, setCustomers] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    diagnosis: '',
    customerId: '',
    equipmentId: '',
    status: 'PENDIENTE',
    entryDate: '',
    deliveryDate: '',
    estimatedTime: '',
    cost: ''
  });

  // Cargar datos iniciales
  useEffect(() => {
    const loadData = async () => {
      try {
        const [customersData, equipmentsData] = await Promise.all([
          customerService.getAllCustomers(),
          equipmentService.getAllEquipments()
        ]);
        setCustomers(customersData);
        setEquipments(equipmentsData);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  // Actualizar formData cuando cambia repair
  useEffect(() => {
    if (repair) {
      setFormData({
        description: repair.description || '',
        diagnosis: repair.diagnosis || '',
        customerId: repair.customer?.id || repair.customerId || '',
        equipmentId: repair.equipment?.id || repair.equipmentId || '',
        status: repair.status || 'PENDIENTE',
        entryDate: repair.entryDate ? repair.entryDate.split('T')[0] : '',
        deliveryDate: repair.deliveryDate ? repair.deliveryDate.split('T')[0] : '',
        estimatedTime: repair.estimatedTime || '',
        cost: repair.cost || ''
      });
    }
  }, [repair]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await repairService.updateRepair(repair.id, formData);
      onRepairUpdated();
      alert('Reparación actualizada exitosamente!');
    } catch (error) {
      console.error('Error actualizando reparación:', error);
      alert('Error al actualizar reparación');
    }
  };

  if (!repair) return null;

  return (
    <div className="form-container">
      <h3 className="form-title">Editar Reparación #{repair.id}</h3>
      <form onSubmit={handleSubmit}>
        
        {/* Descripción */}
        <div className="form-group">
          <label className="form-label">Descripción del Problema</label>
          <textarea 
            className="form-input"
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
            value={formData.diagnosis}
            onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
            rows="2"
          />
        </div>

        {/* Cliente */}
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

        {/* Equipo */}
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

        {/* Fechas */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Fecha de Ingreso</label>
            <input 
              type="date"
              className="form-input"
              value={formData.entryDate}
              onChange={(e) => setFormData({...formData, entryDate: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Fecha de Entrega</label>
            <input 
              type="date"
              className="form-input"
              value={formData.deliveryDate}
              onChange={(e) => setFormData({...formData, deliveryDate: e.target.value})}
            />
          </div>
        </div>

        {/* Tiempo y Costo */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Tiempo Estimado (horas)</label>
            <input 
              type="number"
              className="form-input"
              value={formData.estimatedTime}
              onChange={(e) => setFormData({...formData, estimatedTime: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Costo ($)</label>
            <input 
              type="number"
              step="0.01"
              className="form-input"
              value={formData.cost}
              onChange={(e) => setFormData({...formData, cost: e.target.value})}
            />
          </div>
        </div>

        {/* Estado */}
        <div className="form-group">
          <label className="form-label">Estado</label>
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
          <button type="submit" className="btn btn-success">
            Actualizar
          </button>
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditRepairForm;