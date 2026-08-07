import React, { useState } from 'react';
import { Search, Filter, Plus, Server, CheckCircle2, AlertCircle, Clock, Lock, Key, ShieldAlert } from 'lucide-react';

export default function AssetsTable({ assets, onAddAsset, onStatusChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('Todos');
  const [selectedStatus, setSelectedStatus] = useState('Todos');

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          asset.ip.includes(searchTerm) ||
                          asset.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === 'Todos' || asset.sector === selectedSector;
    const matchesStatus = selectedStatus === 'Todos' || asset.status === selectedStatus;
    return matchesSearch && matchesSector && matchesStatus;
  });

  return (
    <div className="tactical-card rounded-xl p-5 border border-slate-800 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            Inventário de Ativos, Nós Táticos & Chaves Criptográficas
          </h3>
          <p className="text-xs text-slate-400">Monitoramento de integridade dos servidores, gateways de rádio e enlaces nos PEFs</p>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por ID, Nome, IP, Tipo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg pl-9 pr-3 py-2 w-56 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Sector / PEF Filter */}
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option value="Todos">Todos os Setores & PEFs</option>
            <option value="Pelotão de Comunicações">Pelotão de Comunicações</option>
            <option value="Estado-Maior (S1-S7)">Estado-Maior (S1-S7)</option>
            <option value="Companhia de Comando">Companhia de Comando</option>
            <option value="Destacamento Pacaraima (PEF)">Destacamento Pacaraima (PEF)</option>
            <option value="Destacamento Bonfim (PEF)">Destacamento Bonfim (PEF)</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option value="Todos">Todos os Status</option>
            <option value="Online">Online</option>
            <option value="Degradação">Degradação</option>
            <option value="Manutenção">Manutenção</option>
            <option value="Offline">Offline</option>
          </select>

          {/* Add Asset Modal Trigger */}
          <button
            onClick={onAddAsset}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Cadastrar Nó / Ativo</span>
          </button>
        </div>
      </div>

      {/* Assets Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/90 text-slate-400 font-mono uppercase text-[10px] border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">ID / Nome do Ativo</th>
              <th className="py-3 px-4">Tipo & Tecnologia</th>
              <th className="py-3 px-4">Setor / PEF</th>
              <th className="py-3 px-4">Endereço IP</th>
              <th className="py-3 px-4">Status Cripto</th>
              <th className="py-3 px-4">Recursos (CPU/RAM)</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {filteredAssets.map((asset) => (
              <tr key={asset.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-mono font-bold text-emerald-400">{asset.id}</div>
                  <div className="font-medium text-white text-xs">{asset.name}</div>
                </td>
                <td className="py-3 px-4 text-slate-300">{asset.type}</td>
                <td className="py-3 px-4">
                  <span className="bg-slate-800 border border-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded font-mono">
                    {asset.sector}
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-slate-300">{asset.ip}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <Key className="w-3 h-3 text-emerald-400" />
                    {asset.cryptoKey || 'AES-256'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {asset.status === 'Online' || asset.status === 'Degradação' ? (
                    <div className="flex items-center space-x-2 font-mono text-[11px]">
                      <span className="text-slate-400">C:{asset.cpu}</span>
                      <span className="text-slate-400">M:{asset.mem}</span>
                    </div>
                  ) : (
                    <span className="text-slate-500 font-mono">N/A</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border ${
                    asset.status === 'Online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    asset.status === 'Degradação' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    asset.status === 'Manutenção' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {asset.status === 'Online' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 radar-pulse"></span>}
                    {asset.status === 'Degradação' && <AlertCircle className="w-3 h-3 text-amber-400" />}
                    {asset.status === 'Manutenção' && <Clock className="w-3 h-3 text-blue-400" />}
                    {asset.status === 'Offline' && <ShieldAlert className="w-3 h-3 text-red-400" />}
                    {asset.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => onStatusChange(asset.id)}
                    className="text-[11px] font-mono text-slate-400 hover:text-emerald-400 underline transition-colors"
                  >
                    Alternar Status
                  </button>
                </td>
              </tr>
            ))}

            {filteredAssets.length === 0 && (
              <tr>
                <td colSpan="8" className="py-8 text-center text-slate-500 text-xs font-mono">
                  Nenhum ativo ou nó tático encontrado para os filtros ativos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
