import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import Header from './components/Header';
import KpiGrid from './components/KpiGrid';
import AnalyticsCharts from './components/AnalyticsCharts';
import TacticalMapConnections from './components/TacticalMapConnections';
import AssetsTable from './components/AssetsTable';
import AutomationMonitor from './components/AutomationMonitor';
import AuditLogs from './components/AuditLogs';
import SocThreatMonitor from './components/SocThreatMonitor';
import ClickRippleEffect from './components/ClickRippleEffect';
import {
  initialOperationalStats,
  initialAssetsList,
  initialAuditLogs,
  initialAutomations,
  initialSocThreats
} from './mockData';
import { Plus, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [readiness, setReadiness] = useState('NORMAL');
  const [stats, setStats] = useState(initialOperationalStats);
  const [assets, setAssets] = useState(initialAssetsList);
  const [automations, setAutomations] = useState(initialAutomations);
  const [logs, setLogs] = useState(initialAuditLogs);
  const [threats, setThreats] = useState(initialSocThreats);
  const [isSyncing, setIsSyncing] = useState(false);

  // Modal State for New Asset
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAsset, setNewAsset] = useState({
    id: `GW-PEF-${Math.floor(10 + Math.random() * 90)}`,
    name: '',
    sector: 'Pelotão de Comunicações',
    type: 'Rádio Harris Falcon III',
    ip: '10.7.14.XX',
    status: 'Online',
    cryptoKey: 'AES-256 (Ativa)'
  });

  // Simulated Sync Action
  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setStats(prev => ({
        ...prev,
        uptime: +(99.92 + Math.random() * 0.07).toFixed(2),
        slaCompliance: +(98.0 + Math.random() * 1.5).toFixed(1),
        resolvedToday: prev.resolvedToday + 1
      }));
      
      const newLog = {
        id: `LOG-${Math.floor(9100 + Math.random() * 900)}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        user: 'Ten. Ferreira (S7)',
        role: 'S7/Oficial de TI',
        action: 'Sincronização Telemetria C2 & Satélite',
        details: 'Varredura de enlaces operacionais e gateways em Pacaraima e Bonfim',
        status: 'Sucesso'
      };
      setLogs(prev => [newLog, ...prev]);
      setIsSyncing(false);
    }, 1000);
  };

  // Toggle Asset Status
  const handleStatusChange = (id) => {
    setAssets(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'Online' ? 'Degradação' : item.status === 'Degradação' ? 'Manutenção' : item.status === 'Manutenção' ? 'Offline' : 'Online';
        return { ...item, status: nextStatus, lastCheck: 'Agora' };
      }
      return item;
    }));
  };

  // Block IP manually on SOC
  const handleBlockIp = (ip) => {
    const newLog = {
      id: `LOG-${Math.floor(9100 + Math.random() * 900)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: 'S7/SOC Guard',
      role: 'Comandante',
      action: 'Isolamento Lógico de IP',
      details: `IP ${ip} isolado manualmente via console SOC Fortinet`,
      status: 'Sucesso'
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // Toggle Automation Status
  const handleToggleAutomation = (id) => {
    setAutomations(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'Ativo' ? 'Pausado' : 'Ativo';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  // Run Manual Automation Script
  const handleRunScript = (id) => {
    setAutomations(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, lastRun: 'Agora (OK)' };
      }
      return item;
    }));
  };

  // Add Asset Form Handler
  const handleAddAssetSubmit = (e) => {
    e.preventDefault();
    if (!newAsset.name) return;

    const created = {
      ...newAsset,
      cpu: '15%',
      mem: '28%',
      lastCheck: 'Agora'
    };

    setAssets(prev => [created, ...prev]);
    setStats(prev => ({ ...prev, managedAssets: prev.managedAssets + 1 }));
    setIsModalOpen(false);
    setNewAsset({
      id: `GW-PEF-${Math.floor(10 + Math.random() * 90)}`,
      name: '',
      sector: 'Pelotão de Comunicações',
      type: 'Rádio Harris Falcon III',
      ip: '10.7.14.XX',
      status: 'Online',
      cryptoKey: 'AES-256 (Ativa)'
    });
  };

  // Export to Excel / XLSX Functionality
  const handleExportReport = () => {
    const wb = XLSX.utils.book_new();

    const summaryData = [
      { Métrica: 'Situação de Prontidão Tática', Valor: readiness },
      { Métrica: 'Disponibilidade de Enlaces (%)', Valor: `${stats.uptime}%` },
      { Métrica: 'Conformidade de SLA GLPI (%)', Valor: `${stats.slaCompliance}%` },
      { Métrica: 'Efetividade Criptográfica (%)', Valor: `${stats.encryptionRate}%` },
      { Métrica: 'Ativos e Nós Gerenciados', Valor: stats.managedAssets },
      { Métrica: 'Ameaças / Bloqueios SOC', Valor: threats.length },
      { Métrica: 'Data da Exportação', Valor: new Date().toLocaleString('pt-BR') }
    ];
    const summarySheet = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summarySheet, "Resumo Executivo C2");

    const assetsSheet = XLSX.utils.json_to_sheet(assets);
    XLSX.utils.book_append_sheet(wb, assetsSheet, "Inventário de Ativos & Nós");

    const logsSheet = XLSX.utils.json_to_sheet(logs);
    XLSX.utils.book_append_sheet(wb, logsSheet, "Auditoria RBAC");

    const socSheet = XLSX.utils.json_to_sheet(threats);
    XLSX.utils.book_append_sheet(wb, socSheet, "Ameaças SOC");

    XLSX.writeFile(wb, `7º_BIS_Relatorio_C2_NOC_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  return (
    <div className="min-h-screen bg-[#0c120e] text-slate-200 flex flex-col font-sans select-none">
      
      {/* Click Ripple Effect Manager */}
      <ClickRippleEffect />

      {/* Tactical Top Bar / Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        readiness={readiness}
        setReadiness={setReadiness}
        onExportReport={handleExportReport}
        isSyncing={isSyncing}
        onTriggerSync={handleTriggerSync}
      />

      {/* Main Operational Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Tab 1: Dashboard C2 & NOC */}
        {activeTab === 'dashboard' && (
          <>
            <KpiGrid stats={stats} />
            <TacticalMapConnections />
            <AnalyticsCharts />
            <AssetsTable
              assets={assets}
              onAddAsset={() => setIsModalOpen(true)}
              onStatusChange={handleStatusChange}
            />
          </>
        )}

        {/* Tab 2: Map & Tactical Mesh Connections directly */}
        {activeTab === 'map' && (
          <TacticalMapConnections />
        )}

        {/* Tab 3: Assets */}
        {activeTab === 'assets' && (
          <AssetsTable
            assets={assets}
            onAddAsset={() => setIsModalOpen(true)}
            onStatusChange={handleStatusChange}
          />
        )}

        {/* Tab 4: Automations */}
        {activeTab === 'automations' && (
          <AutomationMonitor
            automations={automations}
            onToggleAutomation={handleToggleAutomation}
            onRunScript={handleRunScript}
          />
        )}

        {/* Tab 5: SOC Threats */}
        {activeTab === 'soc' && (
          <SocThreatMonitor
            threats={threats}
            onBlockIp={handleBlockIp}
          />
        )}

        {/* Tab 6: Audit */}
        {activeTab === 'audit' && (
          <AuditLogs logs={logs} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e2e26] bg-[#090d0b] py-4 text-center text-xs text-slate-400 font-mono">
        <p>7º Batalhão de Infantaria de Selva • Exército Brasileiro — Pelotão de Comunicações & NOC/SOC C2</p>
        <p className="text-[11px] text-slate-500 mt-0.5">Desenvolvido com React, Leaflet, Vite, Tailwind CSS & Recharts</p>
      </footer>

      {/* Modal for Adding Asset */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="hud-card bg-[#141e19] border border-[#22352b] rounded-2xl p-6 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-bold text-slate-100 mb-1 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-400" />
              Cadastrar Novo Nó / Equipamento C2
            </h3>
            <p className="text-xs text-slate-400 mb-4">Adicione um ativo ao inventário do Pelotão de Comunicações ou PEFs</p>

            <form onSubmit={handleAddAssetSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Identificador (ID)</label>
                <input
                  type="text"
                  value={newAsset.id}
                  onChange={(e) => setNewAsset({ ...newAsset, id: e.target.value })}
                  className="w-full bg-[#0c120e] border border-[#22352b] rounded-lg p-2 text-slate-200 font-mono focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Nome do Equipamento / Nó</label>
                <input
                  type="text"
                  placeholder="Ex: Rádio Harris Falcon PEF Pacaraima"
                  value={newAsset.name}
                  onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  className="w-full bg-[#0c120e] border border-[#22352b] rounded-lg p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Setor / PEF</label>
                  <select
                    value={newAsset.sector}
                    onChange={(e) => setNewAsset({ ...newAsset, sector: e.target.value })}
                    className="w-full bg-[#0c120e] border border-[#22352b] rounded-lg p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Pelotão de Comunicações">Pelotão de Comunicações</option>
                    <option value="Estado-Maior (S1-S7)">Estado-Maior (S1-S7)</option>
                    <option value="Companhia de Comando">Companhia de Comando</option>
                    <option value="Destacamento Pacaraima (PEF)">Destacamento Pacaraima (PEF)</option>
                    <option value="Destacamento Bonfim (PEF)">Destacamento Bonfim (PEF)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Endereço IP</label>
                  <input
                    type="text"
                    value={newAsset.ip}
                    onChange={(e) => setNewAsset({ ...newAsset, ip: e.target.value })}
                    className="w-full bg-[#0c120e] border border-[#22352b] rounded-lg p-2 text-slate-200 font-mono focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Tipo de Tecnologia</label>
                <input
                  type="text"
                  placeholder="Ex: Rádio Harris / Enlace Satelital / Switch Layer3"
                  value={newAsset.type}
                  onChange={(e) => setNewAsset({ ...newAsset, type: e.target.value })}
                  className="w-full bg-[#0c120e] border border-[#22352b] rounded-lg p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-[#1e2e26] hover:bg-[#283e33] text-slate-300 rounded-lg font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium"
                >
                  Salvar Nó
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
