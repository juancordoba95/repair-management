import { useState, useEffect } from 'react';
import equipmentService from '../services/equipmentService';
import EquipmentForm from './EquipmentForm';
import '../styles/EquipmentList.css';

const EquipmentList = () => {
  const [equipments, setEquipments] = useState([]);
  const [editingEquipment, setEditingEquipment] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    loadEquipments();
  }, []);

  const loadEquipments = async () => {
    try {
      const data = await equipmentService.getAllEquipments();
      setEquipments(data);
    } catch (error) {
      console.error('Error loading equipments:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este equipo?')) {
      try {
        await equipmentService.deleteEquipment(id);
        loadEquipments();
        alert('Equipo eliminado exitosamente!');
      } catch (error) {
        console.error('Error deleting equipment:', error);
        alert('Error al eliminar equipo');
      }
    }
  };

  return (
    <div className="equipment-list-container">
      <div className="equipment-list-header">
        <h2>Lista de Equipos</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancelar' : 'Nuevo Equipo'}
        </button>
      </div>

      {showCreateForm && (
        <EquipmentForm 
          onEquipmentSaved={() => {
            setShowCreateForm(false);
            loadEquipments();
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {editingEquipment && (
        <EquipmentForm 
          equipment={editingEquipment}
          onEquipmentSaved={() => {
            setEditingEquipment(null);
            loadEquipments();
          }}
          onCancel={() => setEditingEquipment(null)}
        />
      )}

      <div className="equipments-grid">
        {equipments.map(equipment => (
          <div key={equipment.id} className="equipment-card">
            <div className="equipment-header">
              <h3>{equipment.type}</h3>
              <span className="equipment-id">#{equipment.id}</span>
            </div>

            <div className="equipment-content">
              <div className="equipment-details">
                <div className="detail-row">
                  <label>Marca:</label>
                  <span>{equipment.brand}</span>
                </div>
                <div className="detail-row">
                  <label>Modelo:</label>
                  <span>{equipment.model}</span>
                </div>
                <div className="detail-row">
                  <label>Cliente:</label>
                  <span>{equipment.customer?.name || 'No asignado'}</span>
                </div>
              </div>

              <div className="equipment-stats">
                <span className="stat-item">
                  Reparaciones: <strong>{equipment.repairs?.length || 0}</strong>
                </span>
              </div>
            </div>

            <div className="equipment-actions">
              <button 
                className="btn btn-warning btn-sm"
                onClick={() => setEditingEquipment(equipment)}
              >
                Editar
              </button>
              <button 
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(equipment.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {equipments.length === 0 && (
        <div className="no-equipments">
          <p>No hay equipos registrados</p>
        </div>
      )}
    </div>
  );
};

export default EquipmentList;