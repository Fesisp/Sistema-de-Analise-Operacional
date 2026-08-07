import React, { useState } from 'react';
import { ShieldAlert, Lock, AlertTriangle, CheckCircle2, ShieldCheck, Terminal, Ban, Eye } from 'lucide-react';

export default function SocThreatMonitor({ threats, onBlockIp }) {
  const [blockedIps, setBlockedIps] = useState([]);

  const handleManualBlock = (ip) => {
    setBlockedIps(prev => [...prev, ip]);
    onBlockIp(ip);
  };

  return (
    <div className="space-y-6 mb-6">
      
      {/* Overview Banner */}
      <div className="tactical-card rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            <h3 className="text-sm font-bold text-white">Security Operations Center (SOC) & Firewall Monitor</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Detecção em tempo real de varreduras de rede, tentativas de brute-force e bloqueios automáticos no Fortinet 100F.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-lg font-mono text-xs">
          <div>
            <span className="text-slate-500 text-[10px] block uppercase">Bloqueios Ativos</span>
            <span className="text-red-400 font-bold">142 IPs Retidos</span>
          </div>
          <div className="h-6 w-px bg-slate-800"></div>
          <div>
            <span className="text-slate-500 text-[10px] block uppercase">Regras Cripto</span>
            <span className="text-emerald-400 font-bold">Type-1 Handshake</span>
          </div>
        </div>
      </div>

      {/* Threats Table */}
      <div className="tactical-card rounded-xl p-5 border border-slate-800">
        <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          Log de Ameaças & Anomalias de Rede Recentes
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 font-mono uppercase text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">ID / Horário</th>
                <th className="py-3 px-4">Endereço IP Origem</th>
                <th className="py-3 px-4">Origem da Conexão</th>
                <th className="py-3 px-4">Porta Alvo</th>
                <th className="py-3 px-4">Tipo de Ameaça</th>
                <th className="py-3 px-4">Severidade</th>
                <th className="py-3 px-4 text-right">Ação do Firewall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {threats.map((threat) => {
                const isBlocked = blockedIps.includes(threat.sourceIp);
                return (
                  <tr key={threat.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-red-400 text-[11px]">{threat.id}</div>
                      <div className="font-mono text-slate-500 text-[10px]">{threat.timestamp}</div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-white">{threat.sourceIp}</td>
                    <td className="py-3 px-4 text-slate-300">{threat.origin}</td>
                    <td className="py-3 px-4 font-mono text-amber-400">{threat.targetPort}</td>
                    <td className="py-3 px-4 font-medium text-slate-200">{threat.threatType}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                        threat.severity === 'Alta' ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                        threat.severity === 'Média' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                        'bg-blue-500/10 text-blue-400 border-blue-500/30'
                      }`}>
                        {threat.severity}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {isBlocked ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-red-400 bg-red-500/10 px-2 py-1 rounded border border-red-500/30">
                          <Ban className="w-3 h-3" /> Blocked Manual
                        </span>
                      ) : (
                        <button
                          onClick={() => handleManualBlock(threat.sourceIp)}
                          className="bg-red-600/80 hover:bg-red-500 text-white font-mono text-[10px] px-2.5 py-1 rounded transition-colors"
                        >
                          Isolar IP
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
