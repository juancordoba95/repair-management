import { useState } from 'react';
import RepairList from './components/RepairList';
import CustomerList from './components/CustomerList';
import EquipmentList from './components/EquipmentList';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('repairs');

  const tabs = [
    { id: 'repairs', label: 'Reparaciones', component: <RepairList /> },
    { id: 'customers', label: 'Clientes', component: <CustomerList /> },
    { id: 'equipments', label: 'Equipos', component: <EquipmentList /> }
  ];

  const activeComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Taller de Reparaciones</h1>
        <p className="app-subtitle">Sistema de Gestión Integral</p>
      </header>

      <nav className="app-nav">
        <div className="nav-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="app-main">
        {activeComponent}
      </main>
    </div>
  );
}

export default App;