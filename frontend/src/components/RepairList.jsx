import { useState, useEffect } from 'react';
import repairService from '../services/repairService';
import CreateRepairForm from './CreateRepairForm';
import EditRepairForm from './EditRepairForm';
import '../styles/RepairList.css';

const RepairList = () => {
  const [repairs, setRepairs] = useState([]);
  const [editingRepair, setEditingRepair] = useState(null);

  const loadRepairs = async () => {
    try {
      const data = await repairService.getAllRepairs();
      setRepairs(data);
    } catch (error) {
      console.error('Error loading repairs:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reparación?')) {
      try {
        await repairService.deleteRepair(id);
        loadRepairs();
        alert('Reparación eliminada exitosamente!');
      } catch (error) {
        console.error('Error eliminando reparación:', error);
        alert('Error al eliminar reparación');
      }
    }
  };

  const handleEdit = (repair) => {
    setEditingRepair(repair);
  };

  const handleCancelEdit = () => {
    setEditingRepair(null);
  };

  const translateStatus = (status) => {
    const statusMap = {
      'PENDIENTE': 'Pendiente',
      'EN_DIAGNOSTICO': 'En Diagnóstico', 
      'EN_REPARACION': 'En Reparación',
      'TERMINADO': 'Terminado',
      'ENTREGADO': 'Entregado',
      'CANCELADO': 'Cancelado'
    };
    return statusMap[status] || status;
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`;
  };

  useEffect(() => {
    loadRepairs();
  }, []);

  return (
    <div className="repairs-container">
      <CreateRepairForm onRepairCreated={loadRepairs} />
      
      {editingRepair && (
        <EditRepairForm 
          repair={editingRepair}
          onRepairUpdated={() => {
            loadRepairs();
            setEditingRepair(null);
          }}
          onCancel={handleCancelEdit}
        />
      )}
      
      <h2>Lista de Reparaciones</h2>
      <table className="repairs-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {repairs.map(repair => (
            <tr key={repair.id}>
              <td>{repair.id}</td>
              <td>{repair.description}</td>
              <td>
                <span className={getStatusClass(repair.status)}>
                  {translateStatus(repair.status)}
                </span>
              </td>
              <td className="actions-cell">
                <button 
                  onClick={() => handleEdit(repair)}
                  className="btn btn-warning"
                >
                  Editar
                </button>
                <button 
                  onClick={() => handleDelete(repair.id)}
                  className="btn btn-danger"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RepairList;