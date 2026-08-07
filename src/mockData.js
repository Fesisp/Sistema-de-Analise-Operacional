// Expanded Tactical C2 & NOC Mock Data for 7º BIS

export const tacticalReadinessLevels = {
  NORMAL: { label: 'DEFESA NORMAL', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  SOBREAVISO: { label: 'SOBREAVISO TÁTICO', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  GLO: { label: 'OPERAÇÃO GLO / SELVA', color: 'bg-red-500/20 text-red-400 border-red-500/40' }
};

export const initialOperationalStats = {
  uptime: 99.96,
  uptimePrevMonth: 99.88,
  slaCompliance: 98.6,
  slaPrevMonth: 97.4,
  encryptionRate: 100.0,
  cryptoPrevMonth: 96.5,
  managedAssets: 312,
  activeAutomations: 42,
  criticalIncidents: 1,
  resolvedToday: 58,
  satelliteBandwidthMbps: 450,
  tacticalNodesActive: 18
};

// Latency & Network Traffic last 24h
export const networkTraffic24h = [
  { time: '00:00', fibraMbps: 380, sateliteMbps: 120, latenciaMs: 18 },
  { time: '03:00', fibraMbps: 210, sateliteMbps: 95, latenciaMs: 16 },
  { time: '06:00', fibraMbps: 450, sateliteMbps: 140, latenciaMs: 22 },
  { time: '09:00', fibraMbps: 890, sateliteMbps: 310, latenciaMs: 35 },
  { time: '12:00', fibraMbps: 940, sateliteMbps: 350, latenciaMs: 29 },
  { time: '15:00', fibraMbps: 820, sateliteMbps: 290, latenciaMs: 31 },
  { time: '18:00', fibraMbps: 670, sateliteMbps: 240, latenciaMs: 24 },
  { time: '21:00', fibraMbps: 510, sateliteMbps: 180, latenciaMs: 19 }
];

export const incidentTypesComposed = [
  { category: 'Comunicações & Rádio Tático', n1: 18, n2: 12, n3: 5, total: 35, color: '#10B981' },
  { category: 'Hardware & Estações de Fronteira', n1: 24, n2: 10, n3: 2, total: 36, color: '#3B82F6' },
  { category: 'Identidade AD & Permissões RBAC', n1: 15, n2: 8, n3: 1, total: 24, color: '#EAB308' },
  { category: 'Sistemas C2 & Defesa Institucional', n1: 12, n2: 6, n3: 3, total: 21, color: '#EC4899' },
  { category: 'Enlace Satelital / Starlink', n1: 8, n2: 4, n3: 2, total: 14, color: '#8B5CF6' }
];

export const sectorDistributionData = [
  { sector: 'Estado-Maior (S1-S7)', chamados: 42, ativos: 55, latencia: '14ms' },
  { sector: 'Companhia de Comando', chamados: 35, ativos: 68, latencia: '18ms' },
  { sector: 'Infantaria de Selva (1ª Cia)', chamados: 28, ativos: 42, latencia: '28ms' },
  { sector: 'Infantaria de Selva (3ª Cia)', chamados: 24, ativos: 40, latencia: '32ms' },
  { sector: 'Pelotão de Comunicações / NOC', chamados: 18, ativos: 75, latencia: '4ms' },
  { sector: 'Destacamento Pacaraima (PEF)', chamados: 14, ativos: 18, latencia: '110ms' },
  { sector: 'Destacamento Bonfim (PEF)', chamados: 11, ativos: 14, latencia: '95ms' }
];

export const initialAssetsList = [
  { id: 'SRV-NOC-01', name: 'Servidor Central AD/DC & Criptografia', sector: 'Pelotão de Comunicações', type: 'Servidor Windows Server 2022', ip: '10.7.0.10', status: 'Online', cryptoKey: 'AES-256 (Ativa)', cpu: '18%', mem: '42%', lastCheck: 'Há 1 min' },
  { id: 'GW-PACARAIMA-01', name: 'Gateway Tático Fronteira Pacaraima', sector: 'Destacamento Pacaraima (PEF)', type: 'Rádio Harris Falcon III / Sat', ip: '10.7.10.1', status: 'Online', cryptoKey: 'Type-1 (Ativa)', cpu: '34%', mem: '58%', lastCheck: 'Há 2 min' },
  { id: 'FW-BIS-PRIMARY', name: 'Firewall de Borda Fortinet 100F', sector: 'Pelotão de Comunicações', type: 'Appliance SOC/NOC', ip: '10.7.0.1', status: 'Online', cryptoKey: 'HA Cluster', cpu: '12%', mem: '30%', lastCheck: 'Agora' },
  { id: 'SW-CORE-01', name: 'Switch Core 48P Fiber Optic', sector: 'Pelotão de Comunicações', type: 'Switch Gerenciável Layer3', ip: '10.7.0.2', status: 'Online', cryptoKey: '802.1X Auth', cpu: '8%', mem: '24%', lastCheck: 'Há 3 min' },
  { id: 'GW-BONFIM-01', name: 'Enlace Satelital Starlink Mil-Spec', sector: 'Destacamento Bonfim (PEF)', type: 'Terminal Satelital Ku/Ka', ip: '10.7.12.1', status: 'Degradação', cryptoKey: 'AES-256', cpu: '62%', mem: '71%', lastCheck: 'Alerta Latência 180ms' },
  { id: 'ST-S7-COMMAND', name: 'Workstation Oficial de TI (S7)', sector: 'Estado-Maior (S1-S7)', type: 'Workstation i9 64GB', ip: '10.7.2.45', status: 'Online', cryptoKey: 'Smartcard PKI', cpu: '22%', mem: '48%', lastCheck: 'Há 4 min' },
  { id: 'ST-LOG-02', name: 'Estação Suprimento & Logística', sector: 'Companhia de Comando', type: 'Desktop i5 16GB', ip: '10.7.3.18', status: 'Manutenção', cryptoKey: 'Pendente', cpu: '0%', mem: '0%', lastCheck: 'Há 1 hora' },
  { id: 'SRV-RADIO-SELVA', name: 'Servidor Mesh VHF/HF Selva', sector: 'Pelotão de Comunicações', type: 'Gateway de Voz RoIP', ip: '10.7.0.50', status: 'Offline', cryptoKey: 'FALHA CHAVE', cpu: '0%', mem: '0%', lastCheck: 'ALERTA N3 (Critical)' },
];

export const initialAuditLogs = [
  { id: 'LOG-9104', timestamp: '2026-08-07 15:50:12', user: 'Comandante do Batalhão', role: 'Comandante', action: 'Consulta Painel C2 & Prontidão', details: 'Acesso às métricas de criptografia e malha de rádio', status: 'Sucesso' },
  { id: 'LOG-9103', timestamp: '2026-08-07 15:42:00', user: 'Ten. Ferreira (S7)', role: 'S7/Oficial de TI', action: 'Rotação de Chaves Criptográficas', details: 'Executado script `rotate_crypto_keys.py` em 18 nós táticos', status: 'Sucesso' },
  { id: 'LOG-9102', timestamp: '2026-08-07 14:15:30', user: 'Sgt. Oliveira', role: 'Operador de Rádio', action: 'Ajuste Frequência Harris Falcon III', details: 'Sincronização de canal RoIP Pacaraima', status: 'Sucesso' },
  { id: 'LOG-9101', timestamp: '2026-08-07 12:00:10', user: 'SOC Fortinet Firewall', role: 'Bot de Auditoria', action: 'Bloqueio de Varredura Externa', details: 'IP 185.220.101.4 bloqueado na porta SSH 22', status: 'Bloqueado' },
];

export const initialAutomations = [
  { id: 'AUT-01', name: 'Varredura Malha Tática RoIP & Satélite', category: 'Conectividade & C2', schedule: 'A cada 2 min', lastRun: 'Há 1 minuto', status: 'Ativo', successRate: '100%', script: 'ping_tactical_mesh.py' },
  { id: 'AUT-02', name: 'Backup Criptografado Delta Off-Grid', category: 'Backup & Storage', schedule: 'A cada 6 horas', lastRun: 'Há 2 horas', status: 'Ativo', successRate: '99.8%', script: 'backup_offgrid_crypto.py' },
  { id: 'AUT-03', name: 'Sincronização Credenciais AD & PKI', category: 'Identidade & RBAC', schedule: 'A cada 1 hora', lastRun: 'Há 15 minutos', status: 'Ativo', successRate: '100%', script: 'sync_pki_ad_tokens.py' },
  { id: 'AUT-04', name: 'Rotação Automática de Chaves Cripto', category: 'Segurança & SOC', schedule: 'Diário (04:00)', lastRun: 'Hoje às 04:00', status: 'Ativo', successRate: '98.5%', script: 'rotate_crypto_keys.py' },
  { id: 'AUT-05', name: 'Monitoria SLA GLPI Chamados Selva', category: 'Gestão de Serviços', schedule: 'Tempo Real', lastRun: 'Agora', status: 'Ativo', successRate: '99.2%', script: 'slamonitor_glpi_bot.py' },
];

// SOC Firewall Threats Log
export const initialSocThreats = [
  { id: 'SOC-801', timestamp: '15:48:22', sourceIp: '187.45.22.12', origin: 'Externa (WAN)', targetPort: '8443 (GLPI)', threatType: 'Tentativa Brute Force', severity: 'Média', action: 'IP Bloqueado por 24h' },
  { id: 'SOC-802', timestamp: '15:12:04', sourceIp: '10.7.3.99', origin: 'Interna (Cia Comando)', targetPort: '445 (SMB)', threatType: 'Comportamento Anômalo', severity: 'Alta', action: 'Isolamento Lógico do Nó' },
  { id: 'SOC-803', timestamp: '13:30:15', sourceIp: '194.26.29.110', origin: 'Externa (WAN)', targetPort: '22 (SSH)', threatType: 'Port Scanning', severity: 'Baixa', action: 'Dropped pelo Fortinet' },
];
