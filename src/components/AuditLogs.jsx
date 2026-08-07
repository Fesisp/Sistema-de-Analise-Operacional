import React, { useState } from 'react';
import { UserCheck, ShieldCheck, Lock, Search, Filter, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

export default function AuditLogs({ logs }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('Todos');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'Todos' || log.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="tactical-card rounded-xl p-5 border border-slate-800 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            Auditoria de Acessos & Log de Segurança (RBAC)
          </h3>
          <p className="text-xs text-slate-400">Rastreabilidade completa de ações administrativas e privilégios no sistema</p>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filtrar logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg pl-9 pr-3 py-2 w-56 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option value="Todos">Todas as Funções (RBAC)</option>
            <option value="Administrador">Administrador</option>
            <option value="Engenheiro / Arquiteto">Engenheiro / Arquiteto</option>
            <option value="Operador N2">Operador N2</option>
            <option value="Bot de Auditoria">Bot de Auditoria</option>
          </select>
        </div>
      </div>

      {/* Logs Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/80 text-slate-400 font-mono uppercase text-[10px] border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">ID / Data & Hora</th>
              <th className="py-3 px-4">Usuário</th>
              <th className="py-3 px-4">Perfil RBAC</th>
              <th className="py-3 px-4">Ação Executada</th>
              <th className="py-3 px-4">Detalhes Operacionais</th>
              <th className="py-3 px-4 text-right">Resultado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-mono font-bold text-emerald-400 text-[11px]">{log.id}</div>
                  <div className="font-mono text-slate-500 text-[10px]">{log.timestamp}</div>
                </td>
                <td className="py-3 px-4 font-semibold text-white">{log.user}</td>
                <td className="py-3 px-4">
                  <span className="bg-slate-800 border border-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded font-mono">
                    {log.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-emerald-300 font-medium">{log.action}</td>
                <td className="py-3 px-4 text-slate-400 text-[11px] max-w-xs truncate">{log.details}</td>
                <td className="py-3 px-4 text-right">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    log.status === 'Sucesso' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {log.status === 'Sucesso' ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <AlertCircle className="w-3 h-3 text-red-400" />}
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
