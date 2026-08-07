import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, ShieldCheck, Lock, Cpu, AlertTriangle, ArrowUpRight, Radio } from 'lucide-react';

export default function KpiGrid({ stats }) {
  const cards = [
    {
      title: 'Disponibilidade de Enlaces',
      value: `${stats.uptime}%`,
      subtitle: 'Fibra Óptica & Satélite Starlink/Gesac',
      icon: Wifi,
      change: '+0.08%',
      color: 'emerald',
      badge: 'Redundância OK'
    },
    {
      title: 'SLAs Cumpridos GLPI N1-N3',
      value: `${stats.slaCompliance}%`,
      subtitle: 'Atendimento a Chamados Operacionais',
      icon: ShieldCheck,
      change: '+1.2%',
      color: 'emerald',
      badge: 'Acima da Meta'
    },
    {
      title: 'Efetividade Criptográfica',
      value: `${stats.encryptionRate}%`,
      subtitle: 'Rádios Harris & Gateways com Chaves OK',
      icon: Lock,
      change: '+3.5%',
      color: 'blue',
      badge: 'Type-1 / AES-256'
    },
    {
      title: 'Sucesso de Automações',
      value: `${stats.activeAutomations} Rotinas`,
      subtitle: 'Scripts Python em Execução N3',
      icon: Cpu,
      change: '+4 scripts',
      color: 'amber',
      badge: 'Daemon 100%'
    },
    {
      title: 'Ameaças & Incidentes Ativos',
      value: stats.criticalIncidents,
      subtitle: 'Requer resposta do Pelotão / SOC',
      icon: AlertTriangle,
      change: '-1 pendente',
      color: 'red',
      badge: stats.criticalIncidents > 0 ? 'Monitorando' : 'Sem Ameaças'
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="hud-card hud-corners hud-card-hover rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group border border-[#22352b]"
          >
            {/* Top soft accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${
              card.color === 'emerald' ? 'bg-emerald-500/80' :
              card.color === 'blue' ? 'bg-sky-500/80' :
              card.color === 'amber' ? 'bg-amber-500/80' : 'bg-rose-500/80'
            }`} />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">{card.title}</span>
                <div className={`p-2 rounded-xl transition-colors ${
                  card.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20' :
                  card.color === 'blue' ? 'bg-sky-500/10 text-sky-400 group-hover:bg-sky-500/20' :
                  card.color === 'amber' ? 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20' : 'bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline space-x-2 my-1">
                <span className="text-2xl font-extrabold font-mono text-slate-100 tracking-tight">{card.value}</span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                  card.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                  card.color === 'blue' ? 'bg-sky-500/10 text-sky-400 border-sky-500/30' :
                  card.color === 'amber' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}>
                  {card.badge}
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#1e2e26] flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400 truncate">{card.subtitle}</span>
              <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" />
                {card.change}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
