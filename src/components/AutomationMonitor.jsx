import React, { useState } from 'react';
import { Cpu, Play, Pause, Terminal, CheckCircle2, AlertTriangle, RefreshCw, FileCode } from 'lucide-react';

export default function AutomationMonitor({ automations, onToggleAutomation, onRunScript }) {
  const [runningId, setRunningId] = useState(null);

  const handleManualRun = (id, name) => {
    setRunningId(id);
    setTimeout(() => {
      onRunScript(id);
      setRunningId(null);
    }, 1200);
  };

  return (
    <div className="space-y-6 mb-6">
      
      {/* Overview Banner */}
      <div className="tactical-card rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-white">Monitor de Automação & Scripting (Python / Shell)</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Orquestração de tarefas críticas de TI N3: Backups, varreduras de malha tática e auditorias em background.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-900/90 border border-slate-800 px-4 py-2.5 rounded-lg font-mono text-xs">
          <div>
            <span className="text-slate-400 text-[10px] block uppercase">Taxa Global de Sucesso</span>
            <span className="text-emerald-400 font-bold">99.1% (Ideal)</span>
          </div>
          <div className="h-6 w-px bg-slate-800"></div>
          <div>
            <span className="text-slate-400 text-[10px] block uppercase">Rotinas Ativas</span>
            <span className="text-amber-400 font-bold">4 / 5</span>
          </div>
        </div>
      </div>

      {/* Grid of Automation Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {automations.map((auto) => {
          const isExecuting = runningId === auto.id;
          return (
            <div key={auto.id} className="tactical-card tactical-card-hover rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-slate-900 border border-slate-700 font-mono text-[10px] text-emerald-400 px-2 py-0.5 rounded">
                    {auto.id}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    auto.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {auto.status === 'Ativo' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 radar-pulse"></span>}
                    {auto.status}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white mb-1">{auto.name}</h4>
                <p className="text-xs text-slate-400 mb-4">{auto.category}</p>

                <div className="bg-slate-950/80 border border-slate-800/80 rounded-lg p-3 space-y-2 mb-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 flex items-center gap-1">
                      <FileCode className="w-3 h-3 text-slate-400" />
                      Script:
                    </span>
                    <span className="text-amber-400">{auto.script}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Frequência:</span>
                    <span className="text-slate-300">{auto.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Última Execução:</span>
                    <span className="text-slate-300">{auto.lastRun}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Taxa de Sucesso:</span>
                    <span className="text-emerald-400 font-bold">{auto.successRate}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 border-t border-slate-800/60 pt-3">
                <button
                  onClick={() => handleManualRun(auto.id, auto.name)}
                  disabled={isExecuting || auto.status !== 'Ativo'}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-medium py-1.5 px-3 rounded-lg border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isExecuting ? 'animate-spin' : ''}`} />
                  <span>{isExecuting ? 'Executando...' : 'Forçar Run'}</span>
                </button>

                <button
                  onClick={() => onToggleAutomation(auto.id)}
                  className={`p-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    auto.status === 'Ativo'
                      ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                  }`}
                  title={auto.status === 'Ativo' ? 'Pausar Automação' : 'Ativar Automação'}
                >
                  {auto.status === 'Ativo' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Terminal Output Simulator */}
      <div className="tactical-card rounded-xl p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Console de Saída de Automações em Tempo Real (Python Daemon Log)
            </h4>
          </div>
          <span className="text-[10px] font-mono text-slate-500">STDERR / STDOUT</span>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg font-mono text-xs text-emerald-400 space-y-1.5 border border-slate-800/80 max-h-48 overflow-y-auto">
          <p className="text-slate-500">[2026-08-07 15:30:01] INFO: Initializing 7th BIS Python Automation Daemon v3.4.2...</p>
          <p className="text-slate-300">[2026-08-07 15:30:05] [AUT-01] Executing ping_tactical_mesh.py &gt; 248 nodes pinged, 0 packet loss.</p>
          <p className="text-slate-300">[2026-08-07 15:31:12] [AUT-03] Executing sync_active_directory.py &gt; LDAP response 200 OK. 142 users synced.</p>
          <p className="text-emerald-400 font-bold">[2026-08-07 15:32:00] [AUT-04] Webhook listener listening on port 8443 for GLPI ticket events...</p>
          {runningId && (
            <p className="text-amber-400 animate-pulse">
              [2026-08-07 15:32:45] [MANUAL-RUN] Invoking script for task ID: {runningId}... [SUCCESS 200]
            </p>
          )}
        </div>
      </div>

    </div>
  );
}
