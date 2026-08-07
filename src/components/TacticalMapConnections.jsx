import React from 'react';
import { MapPin, Wifi, Radio, Server, ShieldCheck, AlertCircle, ShieldAlert } from 'lucide-react';

const locations = [
  { id: 'HQ', name: 'QG 7º BIS (Boa Vista)', type: 'Centro de Comando (NOC)', status: 'Online', ip: '10.7.0.1', links: '4 Links Ativos', color: 'emerald' },
  { id: 'PEF1', name: 'Destacamento Pacaraima (PEF 1)', type: 'Posto de Fronteira (Venezuela)', status: 'Online', ip: '10.7.10.1', links: '2 Enlaces Fibra', color: 'emerald' },
  { id: 'PEF2', name: 'Destacamento Bonfim (PEF 2)', type: 'Posto de Fronteira (Guiana)', status: 'Degradação', ip: '10.7.12.1', links: 'Satélite (Latência 180ms)', color: 'amber' },
  { id: 'PEF3', name: 'Destacamento Normandia (PEF 3)', type: 'Malha Rádio VHF/Selva', status: 'Online', ip: '10.7.14.1', links: 'Rádio RoIP Harris', color: 'emerald' },
  { id: 'SURUCUCU', name: 'Pelotão Surucucu (Selva Inóspita)', type: 'Enlace Satelital Starlink', status: 'Online', ip: '10.7.16.1', links: 'Starlink Mil-Spec', color: 'sky' }
];

export default function TacticalMapConnections() {
  return (
    <div className="hud-card hud-corners rounded-2xl p-5 border border-[#22352b] mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-extrabold text-slate-100 flex items-center gap-2 tracking-tight">
            <Radio className="w-4 h-4 text-emerald-400" />
            Diagrama Esquemático de Conexões Táticas (Roraima / Selva)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Topologia da malha de rede, rádios VHF e conectividade satelital dos Pelotões Especiais de Fronteira (PEFs)
          </p>
        </div>

        <div className="flex items-center space-x-3 text-[10px] font-mono">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 radar-dot"></span> Fibra Operacional
          </span>
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Satélite Degradado
          </span>
          <span className="flex items-center gap-1.5 text-sky-400">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span> Starlink Mil-Spec
          </span>
        </div>
      </div>

      {/* SVG Topology Network Diagram */}
      <div className="bg-[#0a0f0c] p-6 rounded-xl border border-[#1e2e26] relative overflow-hidden">
        
        {/* SVG Mesh Lines */}
        <svg className="w-full h-64 font-mono text-[10px]" viewBox="0 0 800 240">
          <defs>
            <linearGradient id="gradEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.2"/>
            </linearGradient>
            <linearGradient id="gradAmber" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0.8"/>
            </linearGradient>
          </defs>

          {/* Central Hub Lines */}
          <line x1="400" y1="120" x2="160" y2="50" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4,4" />
          <line x1="400" y1="120" x2="640" y2="50" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="6,4" />
          <line x1="400" y1="120" x2="160" y2="190" stroke="#10B981" strokeWidth="2.5" />
          <line x1="400" y1="120" x2="640" y2="190" stroke="#38BDF8" strokeWidth="2.5" />
          
          {/* Cross Mesh Links */}
          <line x1="160" y1="50" x2="160" y2="190" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />

          {/* Line Labels */}
          <text x="260" y="75" fill="#10B981" fontSize="9">100 Mbps (Fibra)</text>
          <text x="500" y="75" fill="#FACC15" fontSize="9">Satélite (180ms)</text>
          <text x="260" y="170" fill="#10B981" fontSize="9">VHF RoIP Harris</text>
          <text x="500" y="170" fill="#38BDF8" fontSize="9">Starlink 350Mbps</text>
        </svg>

        {/* Nodes Positioning */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
          
          {/* Top Row Nodes */}
          <div className="flex justify-between items-center px-8">
            <div className="pointer-events-auto bg-[#141e19] border border-emerald-500/40 p-3 rounded-xl shadow-lg w-48 font-mono">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-emerald-400 text-xs">PEF Pacaraima</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <p className="text-[10px] text-slate-400">IP: 10.7.10.1</p>
              <p className="text-[9px] text-slate-500">Fronteira Venezuela</p>
            </div>

            <div className="pointer-events-auto bg-[#141e19] border border-amber-500/40 p-3 rounded-xl shadow-lg w-48 font-mono">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-amber-400 text-xs">PEF Bonfim</span>
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              </div>
              <p className="text-[10px] text-slate-400">IP: 10.7.12.1</p>
              <p className="text-[9px] text-slate-500">Fronteira Guiana</p>
            </div>
          </div>

          {/* Central HQ Hub Node */}
          <div className="flex justify-center">
            <div className="pointer-events-auto bg-[#1b2a22] border-2 border-emerald-500 p-3.5 rounded-2xl shadow-2xl w-64 text-center font-mono relative">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                CENTRO NOC CENTRAL
              </span>
              <h4 className="font-bold text-slate-100 text-xs mt-1">QG 7º BIS (Boa Vista)</h4>
              <p className="text-[10px] text-emerald-400 font-bold">10.7.0.1 (Core Switch)</p>
            </div>
          </div>

          {/* Bottom Row Nodes */}
          <div className="flex justify-between items-center px-8">
            <div className="pointer-events-auto bg-[#141e19] border border-emerald-500/40 p-3 rounded-xl shadow-lg w-48 font-mono">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-emerald-400 text-xs">PEF Normandia</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <p className="text-[10px] text-slate-400">IP: 10.7.14.1</p>
              <p className="text-[9px] text-slate-500">Malha Rádio Selva</p>
            </div>

            <div className="pointer-events-auto bg-[#141e19] border border-sky-500/40 p-3 rounded-xl shadow-lg w-48 font-mono">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sky-400 text-xs">Pelotão Surucucu</span>
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
              </div>
              <p className="text-[10px] text-slate-400">IP: 10.7.16.1</p>
              <p className="text-[9px] text-slate-500">Selva Inóspita</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
