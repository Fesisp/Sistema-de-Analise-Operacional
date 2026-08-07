import React from 'react';
import { motion } from 'framer-motion';
import { Shield, RefreshCw, Download, Activity, Server, Cpu, ShieldAlert, UserCheck, Map } from 'lucide-react';
import { tacticalReadinessLevels } from '../mockData';

export default function Header({
  activeTab,
  setActiveTab,
  readiness,
  setReadiness,
  onExportReport,
  isSyncing,
  onTriggerSync
}) {
  const currentReadiness = tacticalReadinessLevels[readiness];

  return (
    <header className="bg-[#0f1713]/95 border-b border-[#1e2e26] backdrop-blur-xl sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Command Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-3.5 border-b border-[#1e2e26]/80 gap-4">
          
          {/* Logo & Operational Status */}
          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-800 to-[#0c120e] p-0.5 shadow-lg shadow-emerald-950/80 flex items-center justify-center relative group"
            >
              <div className="w-full h-full bg-[#0c120e] rounded-[10px] flex items-center justify-center border border-emerald-500/40">
                <Shield className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 radar-dot border-2 border-[#0c120e]"></span>
            </motion.div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-inner">
                  7º BIS • EXÉRCITO BRASILEIRO
                </span>
                <span className="flex items-center space-x-1.5 text-[11px] text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 radar-dot inline-block"></span>
                  <span className="font-semibold tracking-wide">C2 & NOC ONLINE</span>
                </span>
              </div>
              <h1 className="text-lg font-extrabold text-slate-100 tracking-tight flex items-center gap-2 mt-0.5">
                Centro de Análise Operacional e Comando (NOC / SOC)
              </h1>
            </div>
          </div>

          {/* Tactical Controls & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Readiness Level Selector */}
            <div className="flex items-center space-x-2 bg-[#0c120e] border border-[#22352b] px-3 py-1.5 rounded-xl shadow-inner">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">PRONTIDÃO:</span>
              <select
                value={readiness}
                onChange={(e) => setReadiness(e.target.value)}
                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer transition-all duration-200 ${currentReadiness.color}`}
              >
                <option value="NORMAL">DEFESA NORMAL</option>
                <option value="SOBREAVISO">SOBREAVISO TÁTICO</option>
                <option value="GLO">OPERAÇÃO GLO / SELVA</option>
              </select>
            </div>

            {/* Sync Telemetry Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onTriggerSync}
              disabled={isSyncing}
              className="flex items-center space-x-2 bg-[#1b2a22] hover:bg-[#23372c] text-slate-200 border border-[#273e31] px-3.5 py-2 rounded-xl text-xs font-medium transition-all shadow-md disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="font-mono">{isSyncing ? 'Sincronizando...' : 'Sincronizar Nós'}</span>
            </motion.button>

            {/* Export Report Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExportReport}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-medium px-4 py-2 rounded-xl text-xs shadow-lg shadow-emerald-950/60 border border-emerald-400/30 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-emerald-200" />
              <span className="font-mono font-semibold">Exportar BI (XLSX)</span>
            </motion.button>
          </div>
        </div>

        {/* Navigation Tabs including Cartographic Map */}
        <div className="flex space-x-2 py-2 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'NOC & BI Operacional', icon: Activity },
            { id: 'map', label: 'Mapa de Conexões Táticas', icon: Map },
            { id: 'assets', label: 'Ativos & Nós Táticos', icon: Server },
            { id: 'automations', label: 'Automações & Scripts N3', icon: Cpu },
            { id: 'soc', label: 'SOC & Security Threats', icon: ShieldAlert },
            { id: 'audit', label: 'Auditoria RBAC', icon: UserCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 shadow-inner'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#1b2a22]/50 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 rounded-xl bg-emerald-500/5 -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
