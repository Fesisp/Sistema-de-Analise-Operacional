import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  Line
} from 'recharts';
import { networkTraffic24h, incidentTypesComposed, sectorDistributionData } from '../mockData';
import { Radio, BarChart3, Activity } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950/95 border border-slate-700/80 p-3 rounded-xl shadow-2xl text-xs font-mono backdrop-blur-md">
        <p className="font-bold text-emerald-400 mb-2 border-b border-slate-800 pb-1 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-slate-500 font-normal">NOC 24h</span>
        </p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center justify-between space-x-4 my-1" style={{ color: entry.color }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: entry.color }}></span>
              <span>{entry.name}:</span>
            </span>
            <span className="font-bold">{entry.value} {entry.unit || ''}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      
      {/* 1. Symmetrical Traffic & Latency Area Chart (NOC 24h) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="lg:col-span-2 hud-card hud-corners rounded-2xl p-5 border border-slate-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2 tracking-tight">
              <Activity className="w-4 h-4 text-emerald-400" />
              Telemetria de Tráfego de Enlaces & Latência Médias (Últimas 24h)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Balanceamento dinâmico: Fibra Óptica Principal vs. Satélite Mil-Spec (Starlink / Gesac)</p>
          </div>
          <div className="flex items-center space-x-2 font-mono text-[10px]">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-semibold shadow-inner">
              Fibra: 940 Mbps
            </span>
            <span className="bg-purple-500/10 text-purple-400 border border-purple-500/30 px-2.5 py-1 rounded-lg font-semibold shadow-inner">
              Sat: 350 Mbps
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={networkTraffic24h} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFibra" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" fontSize={11} tickLine={false} unit="M" />
              <YAxis yAxisId="right" orientation="right" stroke="#eab308" fontSize={11} tickLine={false} unit="ms" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Area yAxisId="left" type="monotone" dataKey="fibraMbps" name="Fibra Óptica (Mbps)" stroke="#10B981" fillOpacity={1} fill="url(#colorFibra)" strokeWidth={2.5} />
              <Area yAxisId="left" type="monotone" dataKey="sateliteMbps" name="Enlace Satelital (Mbps)" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorSat)" strokeWidth={2.5} />
              <Line yAxisId="right" type="monotone" dataKey="latenciaMs" name="Latência (ms)" stroke="#EAB308" strokeWidth={3} dot={{ r: 4, fill: '#EAB308', strokeWidth: 2, stroke: '#090e1a' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* 2. Composed Incident Categories Bar Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="hud-card hud-corners rounded-2xl p-5 border border-slate-800/80 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-400" />
              Tipologia por Categoria & Nível
            </h3>
          </div>
          <p className="text-xs text-slate-400 mb-4">Composição de incidentes N1, N2 e N3</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incidentTypesComposed} layout="vertical" margin={{ top: 5, right: 10, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={9} tickLine={false} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="n1" name="N1 - Suporte" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="n2" name="N2 - Redes" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="n3" name="N3 - Especializado" stackId="a" fill="#EAB308" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-3 text-[11px] font-mono text-slate-400 flex justify-between">
          <span>Total Registrado: 130</span>
          <span className="text-emerald-400 font-bold">Resolução 98.6%</span>
        </div>
      </motion.div>

      {/* 3. Subunits & Border Posts (PEFs) Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="lg:col-span-3 hud-card hud-corners rounded-2xl p-5 border border-slate-800/80"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              Carga Operacional por Subunidade & Pelotões Especiais de Fronteira (PEFs)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Ativos alocados, solicitações de suporte e latência de rede no 7º BIS</p>
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sectorDistributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="sector" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="chamados" name="Chamados em Aberto" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ativos" name="Ativos / Rádios Instalados" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}
