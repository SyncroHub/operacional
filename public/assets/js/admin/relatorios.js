// ── Admin Relatórios ──
// Dependências: state.js

const RELATORIOS_DATA = [
  {
    modulo:'Dashboard', titulo:'Visão Geral do Grupo',
    badgeBg:'rgba(26,48,104,.10)', badgeColor:'var(--navy)',
    iconeModulo:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    relatorios:[
      { titulo:'Resumo Executivo',         desc:'KPIs principais consolidados: faturamento, meta, atingimento e crescimento vs. LY.',                          status:'em_desenvolvimento', icBg:'rgba(26,48,104,.08)',  icStroke:'#1a3068', ic:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
      { titulo:'Ranking Geral de Lojas',   desc:'Classificação por volume de venda e percentual de atingimento no período selecionado.',                        status:'em_desenvolvimento', icBg:'rgba(45,191,126,.10)', icStroke:'#2dbf7e', ic:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
      { titulo:'Histórico por Período',    desc:'Evolução mensal por loja com comparativo ano anterior e tendência de crescimento.',                             status:'em_analise',         icBg:'rgba(124,58,237,.08)', icStroke:'#7c3aed', ic:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
      { titulo:'Painel por Supervisor',    desc:'Desempenho consolidado das lojas por área de supervisão regional e geral.',                                     status:'em_analise',         icBg:'rgba(14,165,233,.08)', icStroke:'#0ea5e9', ic:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    ]
  },
  {
    modulo:'Vendas', titulo:'Desempenho Comercial',
    badgeBg:'rgba(45,191,126,.12)', badgeColor:'#166534',
    iconeModulo:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    relatorios:[
      { titulo:'Vendas por Período',          desc:'Receita diária, semanal e mensal por loja com drill-down por vendedor.',                                    status:'em_desenvolvimento', icBg:'rgba(45,191,126,.10)', icStroke:'#2dbf7e', ic:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>' },
      { titulo:'Desempenho por Vendedor',     desc:'Volume realizado, percentual de atingimento e comissão acumulada por vendedor.',                            status:'em_desenvolvimento', icBg:'rgba(124,58,237,.08)', icStroke:'#7c3aed', ic:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>' },
      { titulo:'Comparativo LY',              desc:'Crescimento real vs. mesmo período do ano anterior, loja a loja e consolidado.',                            status:'em_analise',         icBg:'rgba(26,48,104,.08)',  icStroke:'#1a3068', ic:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>' },
      { titulo:'Ticket Médio & PA',           desc:'Evolução do ticket médio e peças por atendimento por loja, vendedor e período.',                            status:'em_analise',         icBg:'rgba(245,158,11,.08)', icStroke:'#f59e0b', ic:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
      { titulo:'Canal de Venda (Físico/Digital)', desc:'Participação e evolução do canal físico vs. e-commerce por loja e período.',                            status:'em_analise',         icBg:'rgba(14,165,233,.08)', icStroke:'#0ea5e9', ic:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>' },
      { titulo:'Exportação de Vendas',        desc:'Base completa de lançamentos para análise externa em Excel ou CSV.',                                        status:'em_analise',         icBg:'rgba(108,117,125,.08)',icStroke:'#6c757d', ic:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>' },
    ]
  },
  {
    modulo:'Metas & Cotas', titulo:'Gestão de Metas',
    badgeBg:'rgba(124,58,237,.10)', badgeColor:'#5b21b6',
    iconeModulo:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    relatorios:[
      { titulo:'Atingimento Mensal',     desc:'Percentual de atingimento por loja no ciclo comercial com farol.',             status:'em_desenvolvimento', icBg:'rgba(45,191,126,.10)', icStroke:'#2dbf7e', ic:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' },
      { titulo:'Projeção de Fechamento', desc:'Estimativa de encerramento do ciclo com base na curva histórica e ritmo atual.', status:'em_desenvolvimento', icBg:'rgba(124,58,237,.08)', icStroke:'#7c3aed', ic:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
      { titulo:'Curva Diária',           desc:'Distribuição de pesos e vendas por dia do ciclo comercial com comparativo LY.',  status:'em_desenvolvimento', icBg:'rgba(26,48,104,.08)',  icStroke:'#1a3068', ic:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
      { titulo:'Cotas por Dezena',       desc:'Metas segmentadas em blocos de 10 dias — realizado, cota e gap por dezena.',     status:'em_analise',         icBg:'rgba(245,158,11,.08)', icStroke:'#f59e0b', ic:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
    ]
  },
]

const STATUS_REL = {
  disponivel:        { label:'Disponível',        bg:'rgba(45,191,126,.12)', color:'#166534', border:'rgba(45,191,126,.3)'  },
  em_desenvolvimento:{ label:'Em Desenvolvimento',bg:'rgba(124,58,237,.10)', color:'#5b21b6', border:'rgba(124,58,237,.25)' },
  em_analise:        { label:'Em Análise',        bg:'rgba(245,158,11,.12)', color:'#92400e', border:'rgba(245,158,11,.3)'  },
}

function renderRelatorios() {
  const busca   = (document.getElementById('rel-busca')?.value || '').toLowerCase()
  const filtSt  = document.getElementById('rel-filtro-status')?.value || ''
  const el      = document.getElementById('rel-container')
  if (!el) return

  let totalRels = 0
  const html = RELATORIOS_DATA.map(mod => {
    const rels = mod.relatorios.filter(r => {
      if (filtSt && r.status !== filtSt) return false
      if (busca && !(r.titulo.toLowerCase().includes(busca) || r.desc.toLowerCase().includes(busca) || mod.modulo.toLowerCase().includes(busca))) return false
      return true
    })
    if (!rels.length) return ''
    totalRels += rels.length

    const cards = rels.map(r => {
      const st = STATUS_REL[r.status] || STATUS_REL.em_analise
      const badge = `<span style="flex-shrink:0;padding:3px 9px;border-radius:99px;background:${st.bg};color:${st.color};font-size:10px;font-weight:700;border:1px solid ${st.border}">${st.label}</span>`
      return `<div class="report-card">
        <div class="rc-icon" style="background:${r.icBg}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${r.icStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.ic}</svg>
        </div>
        <div class="rc-body">
          <p class="rc-title">${r.titulo}</p>
          <p class="rc-desc">${r.desc}</p>
        </div>
        ${badge}
      </div>`
    }).join('')

    return `<div class="module-section">
      <div class="module-header">
        <span class="module-badge" style="background:${mod.badgeBg};color:${mod.badgeColor}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${mod.iconeModulo}</svg>
          ${mod.modulo}
        </span>
        <h2 class="module-title">${mod.titulo}</h2>
        <span class="module-count">${rels.length} relatório${rels.length !== 1 ? 's' : ''}</span>
      </div>
      <div class="report-grid">${cards}</div>
    </div>`
  }).join('')

  el.innerHTML = html || `<p style="color:var(--sub);font-size:13px;text-align:center;padding:3rem 0">Nenhum relatório encontrado para os filtros selecionados.</p>`
}
