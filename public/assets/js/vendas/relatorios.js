// ── Vendas Relatórios ──
// Dependências: state.js, resumo.js (calcLoja, getVendasMes), vendedor.js (calcVendedor)

function relCard(cat, iconColor, iconSvg, title, desc, tagClass, tagLabel, actionHtml) {
  return `<div class="report-card cat-${cat}">
    <div class="card-top">
      <div class="card-icon ${iconColor}">${iconSvg}</div>
      <div class="card-info">
        <p class="card-title">${title}</p>
        <p class="card-desc">${desc}</p>
      </div>
    </div>
    <div class="card-meta">
      <span class="card-tag ${tagClass}">${tagLabel}</span>
      ${actionHtml}
    </div>
  </div>`
}

function renderRelatorios() {
  const cfg = S.cfg
  setText('rel-periodo', fmtDate(cfg.inicio) + ' — ' + fmtDate(cfg.fim))

  let totVendaGeral = 0, totAtend = 0
  let prods = { pares:0, meias:0, cintos:0, bonton:0, carteiras:0, pastas:0, outros:0 }
  S.vendedores.forEach(v => {
    const d = calcVendedor(v.id)
    if (!d) return
    totVendaGeral += d.totVenda
    totAtend      += d.totAtend
    Object.keys(prods).forEach(k => prods[k] += d[k]||0)
  })
  const loja     = calcLoja()
  const realizado = totVendaGeral + loja.ecom

  const mockAtendTotal = 352
  setText('rel-stat-total', BRL(realizado > 0 ? realizado : 90130))
  setText('rel-stat-vend',  S.vendedores.length)
  setText('rel-stat-atend', R(totAtend > 0 ? totAtend : mockAtendTotal))

  // Módulo: Vendedores
  const iconPessoa = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a3068" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`

  const MOCK_VEND = {
    1: { meta: 24000, venda: 21480, pa: 2.5, tm: 892.40, atend: 87 },
    2: { meta: 20000, venda: 11250, pa: 2.3, tm: 641.20, atend: 43 },
    3: { meta: 22000, venda: 15840, pa: 2.3, tm: 748.80, atend: 61 },
    4: { meta: 16000, venda: 10080, pa: 2.1, tm: 534.60, atend: 38 },
    5: { meta: 28000, venda: 22370, pa: 2.6, tm: 980.00, atend: 74 },
    6: { meta: 16000, venda:  9110, pa: 2.2, tm: 612.30, atend: 49 },
  }

  const vendSource = S.vendedores.map(v => {
    const d  = calcVendedor(v.id)
    const mk = MOCK_VEND[v.id] || {}
    const meta  = (d?.meta      > 0 ? d.meta      : mk.meta)  || 0
    const venda = (d?.totVenda  > 0 ? d.totVenda  : mk.venda) || 0
    const pa    = (d?.pa        > 0 ? d.pa        : mk.pa)    || 0
    const tm    = (d?.tm        > 0 ? d.tm        : mk.tm)    || 0
    const atend = (d?.totAtend  > 0 ? d.totAtend  : mk.atend) || 0
    return { nome: v.nome, cond: v.cond, cargo: v.cargo, ativo: v.ativo, meta, venda, pa, tm, atend, id: v.id }
  })

  setText('rel-vend-count', vendSource.length + ' vendedor' + (vendSource.length === 1 ? '' : 'es'))

  const vendCards = vendSource.map(v => {
    const pct    = v.meta > 0 ? clamp((v.venda / v.meta) * 100, 0, 200) : 0
    const cor    = pct >= 100 ? '#1a9460' : pct >= 80 ? '#b55a07' : '#842029'
    const ativo  = v.ativo !== false
    const cargo  = v.cargo || 'Vendedor'
    const desc   = `Meta: ${BRL(v.meta)} &nbsp;·&nbsp; Realizado: ${BRL(v.venda)}<br>PA: ${R(v.pa,1)} &nbsp;·&nbsp; TM: ${BRL(v.tm)} &nbsp;·&nbsp; Atend: ${R(v.atend)}`
    const atingBadge = `<span style="font-size:15px;font-weight:700;color:${cor}">${R(pct,1)}%</span>`
    const statusTag  = ativo
      ? `<span class="card-tag" style="background:rgba(45,191,126,.13);color:#1a7a52;border:1px solid rgba(45,191,126,.3)">● Ativo</span>`
      : `<span class="card-tag" style="background:rgba(220,53,69,.10);color:#842029;border:1px solid rgba(220,53,69,.25)">● Inativo</span>`
    const cargoTag   = `<span class="card-tag vend">${cargo}</span>`
    const btn = v.id
      ? `<button class="btn-gerar primary" onclick="goto('vendedor',${v.id})"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>Ver</button>`
      : `<button class="btn-gerar primary" disabled style="opacity:.45;cursor:default"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>Ver</button>`
    return `<div class="report-card cat-vend" style="${ativo ? '' : 'opacity:.7'}">
      <div class="card-top">
        <div class="card-icon navy">${iconPessoa}</div>
        <div class="card-info">
          <p class="card-title">${v.nome}${v.cond ? ` <span style="font-size:11px;font-weight:400;color:var(--sub)">${v.cond}</span>` : ''}</p>
          <p class="card-desc">${desc}</p>
        </div>
      </div>
      <div class="card-meta" style="flex-wrap:wrap;gap:.375rem">
        ${cargoTag}${statusTag}
        <div style="margin-left:auto;display:flex;align-items:center;gap:.5rem">${atingBadge}${btn}</div>
      </div>
    </div>`
  }).join('')
  setHTML('rel-vend-grid', vendCards || `<p style="color:var(--sub);font-size:13px;grid-column:1/-1">Nenhum vendedor cadastrado.</p>`)

  // Módulo: Produtos
  const prodDefs = [
    { key:'pares',     label:'Pares',     ref:S.ind.pares,     svgColor:'#2dbf7e', iconCls:'green' },
    { key:'meias',     label:'Meias',     ref:S.ind.meias,     svgColor:'#2dbf7e', iconCls:'green' },
    { key:'cintos',    label:'Cintos',    ref:S.ind.cintos,    svgColor:'#1a3068', iconCls:'navy'  },
    { key:'bonton',    label:'Bon Ton',   ref:S.ind.bonton,    svgColor:'#7c3aed', iconCls:'purple'},
    { key:'carteiras', label:'Carteiras', ref:S.ind.carteiras, svgColor:'#f59e0b', iconCls:'amber' },
    { key:'pastas',    label:'Pastas',    ref:S.ind.pastas,    svgColor:'#f59e0b', iconCls:'amber' },
    { key:'outros',    label:'Outros',    ref:S.ind.outros,    svgColor:'#6c757d', iconCls:'gray'  },
  ]
  const iconBox = (color) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`
  setText('rel-prod-count', prodDefs.length + ' produtos · ' + (totAtend > 0 ? totAtend + ' atend.' : 'sem atendimentos'))
  const prodCards = prodDefs.map(p => {
    const total  = prods[p.key] || 0
    const media  = totAtend > 0 ? total / totAtend : 0
    const pct    = p.ref > 0 ? clamp((media / p.ref) * 100, 0, 200) : 0
    const cor    = pct >= 100 ? '#1a9460' : pct >= 80 ? '#b55a07' : '#842029'
    const barPct = clamp(pct, 0, 100)
    const desc   = `Total: <strong>${R(total,0)} un.</strong> &nbsp;·&nbsp; Média/atend: <strong>${R(media,2)}</strong><br>Referência: ${p.ref} u/atend`
    const bar    = `<div style="flex:1;background:var(--bg);border-radius:4px;height:7px;overflow:hidden;margin-right:8px">
                      <div style="height:100%;width:${barPct}%;background:${cor};border-radius:4px;transition:width .4s"></div>
                    </div>`
    const pctTag = `<span style="font-size:13px;font-weight:700;color:${cor};white-space:nowrap">${R(pct,1)}%</span>`
    return relCard('prod', p.iconCls, iconBox(p.svgColor), p.label, desc, 'prod', 'Produto', bar + pctTag)
  }).join('')
  setHTML('rel-prod-grid', totAtend > 0 ? prodCards : `<p style="color:var(--sub);font-size:13px;grid-column:1/-1">Sem dados de vendedor para calcular mix.</p>`)
}

// ── Página Relatórios (catálogo) ──

const RELATORIOS_LOJA_DATA = [
  {
    modulo:'Dashboard', titulo:'Visão Geral',
    badgeBg:'rgba(26,48,104,.10)', badgeColor:'var(--navy)',
    iconeModulo:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    relatorios:[
      { titulo:'Resumo do Período',      desc:'Meta, realizado, tipos de venda e indicadores gerais consolidados.',                                    status:'em_analise',         icBg:'rgba(26,48,104,.08)',  icStroke:'#1a3068', ic:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
      { titulo:'Resumo Diário',          desc:'Atendimentos, itens, vendas do dia e comparativo com dia anterior.',                                    status:'em_analise',         icBg:'rgba(45,191,126,.10)', icStroke:'#2dbf7e', ic:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
      { titulo:'Desempenho por Produto', desc:'Ranking de categorias: Pares, Meias, Cintos, Bon Ton, Carteiras, Pastas e Outros.',                    status:'em_analise',         icBg:'rgba(245,158,11,.10)', icStroke:'#f59e0b', ic:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' },
    ]
  },
  {
    modulo:'Vendedores', titulo:'Gestão de Comissão',
    badgeBg:'rgba(124,58,237,.10)', badgeColor:'#7c3aed',
    iconeModulo:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
    relatorios:[
      { titulo:'Desempenho por Vendedor', desc:'Venda individual, atingimento de meta e comissão calculada por vendedor.',                             status:'em_analise',         icBg:'rgba(124,58,237,.08)', icStroke:'#7c3aed', ic:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
      { titulo:'Comissões do Período',    desc:'Total de comissões apuradas por vendedor com base nas cotas e metas.',                                 status:'em_analise',         icBg:'rgba(26,48,104,.08)',  icStroke:'#1a3068', ic:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
      { titulo:'Ranking de Vendedores',   desc:'Classificação por volume vendido e percentual de atingimento de meta.',                                status:'em_analise',         icBg:'rgba(45,191,126,.10)', icStroke:'#2dbf7e', ic:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
    ]
  },
  {
    modulo:'Dados', titulo:'Dados Gerais',
    badgeBg:'rgba(245,158,11,.10)', badgeColor:'#92400e',
    iconeModulo:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    relatorios:[
      { titulo:'Histórico de Lançamentos', desc:'Todos os lançamentos de venda e e-commerce registrados no período.',                                 status:'em_analise',         icBg:'rgba(245,158,11,.08)', icStroke:'#f59e0b', ic:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
      { titulo:'Devoluções',               desc:'Relatório de devoluções registradas e impacto no saldo do período.',                                  status:'em_analise',         icBg:'rgba(220,53,69,.08)',  icStroke:'#dc3545', ic:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
      { titulo:'Dezenas',                  desc:'Desempenho por dezena do mês com meta proporcional e atingimento.',                                   status:'em_analise',         icBg:'rgba(14,165,233,.08)', icStroke:'#0ea5e9', ic:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' },
    ]
  },
]

const STATUS_REL_LOJA = {
  disponivel:        { label:'Disponível',        bg:'rgba(45,191,126,.12)', color:'#166534', border:'rgba(45,191,126,.3)'  },
  em_desenvolvimento:{ label:'Em Desenvolvimento',bg:'rgba(124,58,237,.10)', color:'#5b21b6', border:'rgba(124,58,237,.25)' },
  em_analise:        { label:'Em Análise',        bg:'rgba(245,158,11,.12)', color:'#92400e', border:'rgba(245,158,11,.3)'  },
}

function renderRelatoriosLoja() {
  const busca  = (document.getElementById('rel-loja-busca')?.value || '').toLowerCase()
  const filtSt = document.getElementById('rel-loja-filtro-status')?.value || ''
  const el     = document.getElementById('rel-loja-container')
  if (!el) return

  let totais = { disponivel:0, em_desenvolvimento:0, em_analise:0 }

  const html = RELATORIOS_LOJA_DATA.map(mod => {
    const rels = mod.relatorios.filter(r => {
      if (filtSt && r.status !== filtSt) return false
      if (busca && !(r.titulo.toLowerCase().includes(busca) || r.desc.toLowerCase().includes(busca) || mod.modulo.toLowerCase().includes(busca))) return false
      return true
    })
    if (!rels.length) return ''
    rels.forEach(r => { if (totais[r.status] !== undefined) totais[r.status]++ })

    const cards = rels.map(r => {
      const st = STATUS_REL_LOJA[r.status] || STATUS_REL_LOJA.em_analise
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

  const total = totais.disponivel + totais.em_desenvolvimento + totais.em_analise
  const setEl = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  setEl('relc-stat-total',   total)
  setEl('relc-stat-disp',    totais.disponivel)
  setEl('relc-stat-dev',     totais.em_desenvolvimento)
  setEl('relc-stat-analise', totais.em_analise)

  el.innerHTML = html || `<p style="color:var(--sub);font-size:13px;text-align:center;padding:3rem 0">Nenhum relatório encontrado para os filtros selecionados.</p>`
}
