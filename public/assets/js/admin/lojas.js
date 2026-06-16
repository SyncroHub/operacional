// ── Admin Lojas ──
// Dependências: state.js, auth.js

function renderLojas() {
  const LV = getLojasVisiveis()
  const ativas   = LV.filter(l => l.ativo).length
  const inativas = LV.filter(l => !l.ativo).length
  const totalReal = LV.reduce((s,l) => s + l.realizado, 0)
  const totalMeta = LV.reduce((s,l) => s + l.meta, 0)
  const atingMedio = pct(totalReal, totalMeta)
  const setT = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val }
  setT('lojas-stat-total',   LV.length)
  setT('lojas-stat-ativas',  ativas)
  setT('lojas-stat-inativas',inativas)
  setT('lojas-stat-ating',   R(atingMedio) + '%')

  const busca   = (document.getElementById('lojas-busca')?.value   || '').toLowerCase()
  const ordenar = document.getElementById('lojas-ordenar')?.value  || 'ating-desc'
  const status  = document.getElementById('lojas-status')?.value   || ''

  let lista = LV.filter(l => {
    if (busca && !(l.nome.toLowerCase().includes(busca) || l.cidade.toLowerCase().includes(busca))) return false
    if (status === 'ativa'   && !l.ativo) return false
    if (status === 'inativa' &&  l.ativo) return false
    return true
  })
  lista = [...lista].sort((a, b) => {
    const pa = pct(a.realizado, a.meta), pb = pct(b.realizado, b.meta)
    switch (ordenar) {
      case 'ating-desc': return pb - pa
      case 'ating-asc':  return pa - pb
      case 'real-desc':  return b.realizado - a.realizado
      case 'real-asc':   return a.realizado - b.realizado
      case 'nome-asc':   return a.nome.localeCompare(b.nome, 'pt-BR')
      case 'meta-desc':  return b.meta - a.meta
      default:           return pb - pa
    }
  })

  const countEl = document.getElementById('lojas-module-count')
  if (countEl) countEl.textContent = lista.length + ' loja' + (lista.length !== 1 ? 's' : '')

  const iconLoja = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a3068" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`

  const cards = lista.map(l => {
    const p     = pct(l.realizado, l.meta)
    const cor   = p >= 100 ? '#1a9460' : p >= 80 ? '#b55a07' : '#842029'
    const ativo = l.ativo !== false
    const temDados = l.realizado > 0

    const desc = `Meta: ${BRL(l.meta)} &nbsp;·&nbsp; Realizado: ${temDados ? BRL(l.realizado) : '—'}<br>` +
                 `<span style="font-size:11px;color:var(--sub)">${l.cidade} · ${l.uf}</span>`

    const statusTag = ativo
      ? `<span class="card-tag" style="background:rgba(45,191,126,.13);color:#1a7a52;border:1px solid rgba(45,191,126,.3)">● Ativa</span>`
      : `<span class="card-tag" style="background:rgba(220,53,69,.10);color:#842029;border:1px solid rgba(220,53,69,.25)">● Inativa</span>`

    const pDisplay = temDados
      ? `<span style="font-size:15px;font-weight:700;color:${cor}">${R(p,1)}%</span>`
      : `<span style="font-size:13px;color:var(--sub)">—</span>`

    const progHTML = `<div class="prog-wrap" style="margin:.5rem 0 0"><div class="prog-bar" style="width:${Math.min(p,100)}%;background:${progColor(p)}"></div></div>`

    let kpisHTML = ''
    if (temDados) {
      const pctFisico  = l.realizado > 0 ? Math.round((l.vendaFisica  / l.realizado) * 100) : 0
      const pctDigital = l.realizado > 0 ? Math.round((l.vendaDigital / l.realizado) * 100) : 0
      const tkt  = l.tktMedio > 0 ? 'R$ ' + l.tktMedio.toLocaleString('pt-BR') : '—'
      const paVal = l.pa > 0 ? R(l.pa, 1) + ' pç' : '—'
      const atend = l.atendimentos > 0 ? l.atendimentos.toLocaleString('pt-BR') : '—'

      kpisHTML = `
        <div class="loja-kpis">
          <div class="loja-kpi"><span class="loja-kpi-label">Atendimentos</span><span class="loja-kpi-value">${atend}</span></div>
          <div class="loja-kpi"><span class="loja-kpi-label">PA</span><span class="loja-kpi-value">${paVal}</span></div>
          <div class="loja-kpi"><span class="loja-kpi-label">TKT Médio</span><span class="loja-kpi-value">${tkt}</span></div>
        </div>
        <div class="loja-canais">
          <div class="loja-kpi">
            <span class="loja-kpi-label">🏪 Físico</span>
            <span class="loja-kpi-value" style="color:#1a3068">${BRL(l.vendaFisica)}</span>
            <div style="display:flex;align-items:center;gap:4px;margin-top:2px">
              <div style="flex:1;height:3px;border-radius:99px;background:#e9ecef;overflow:hidden">
                <div style="width:${pctFisico}%;height:100%;background:#1a3068;border-radius:99px"></div>
              </div>
              <span style="font-size:10px;font-weight:700;color:var(--sub)">${pctFisico}%</span>
            </div>
          </div>
          <div class="loja-kpi">
            <span class="loja-kpi-label">🌐 Digital</span>
            <span class="loja-kpi-value" style="color:#6366f1">${BRL(l.vendaDigital)}</span>
            <div style="display:flex;align-items:center;gap:4px;margin-top:2px">
              <div style="flex:1;height:3px;border-radius:99px;background:#e9ecef;overflow:hidden">
                <div style="width:${pctDigital}%;height:100%;background:#6366f1;border-radius:99px"></div>
              </div>
              <span style="font-size:10px;font-weight:700;color:var(--sub)">${pctDigital}%</span>
            </div>
          </div>
        </div>`
    }

    return `<div class="vend-card" style="${ativo ? '' : 'opacity:.7'}">
      <div class="card-top">
        <div class="card-icon navy">${iconLoja}</div>
        <div class="card-info">
          <p class="card-title">${l.nome}</p>
          <p class="card-desc">${desc}</p>
          ${progHTML}
        </div>
      </div>
      ${kpisHTML}
      <div class="card-meta" style="margin-top:${temDados ? '.25rem' : '.5rem'}">
        <span class="card-tag vend">${l.vendedores > 0 ? l.vendedores + ' vendedor' + (l.vendedores !== 1 ? 'es' : '') : 'Sem equipe'}</span>
        ${statusTag}
        <div style="margin-left:auto">${pDisplay}</div>
      </div>
    </div>`
  }).join('')

  const grid = document.getElementById('lojas-grid')
  if (grid) grid.innerHTML = cards || `<p style="color:var(--sub);font-size:13px;grid-column:1/-1">Nenhuma loja encontrada.</p>`
}

function renderVendedores() {
  const LV  = getLojasVisiveis()
  const sel = document.getElementById('vend-filtro-loja')
  const curVal = sel.value
  sel.innerHTML = '<option value="">Todas as lojas</option>'
  LV.forEach(l => { const o = document.createElement('option'); o.value = l.id; o.textContent = l.nome; sel.appendChild(o) })
  if (LV.some(l => String(l.id) === curVal)) sel.value = curVal

  const filtroId = parseInt(sel.value) || 0
  const ordenar  = document.getElementById('vend-ordenar')?.value || 'ating-desc'
  const status   = document.getElementById('vend-status')?.value  || ''

  let lista = VENDEDORES.filter(v => {
    if (!LV.some(l => l.id === v.lojaId)) return false
    if (filtroId && v.lojaId !== filtroId) return false
    if (status === 'ativo'   && !v.ativo) return false
    if (status === 'inativo' &&  v.ativo) return false
    return true
  })
  lista = [...lista].sort((a, b) => {
    const pa = pct(a.realizado, a.meta), pb = pct(b.realizado, b.meta)
    switch (ordenar) {
      case 'ating-desc': return pb - pa
      case 'ating-asc':  return pa - pb
      case 'real-desc':  return b.realizado - a.realizado
      case 'real-asc':   return a.realizado - b.realizado
      case 'nome-asc':   return a.nome.localeCompare(b.nome, 'pt-BR')
      case 'meta-desc':  return b.meta - a.meta
      default:           return pb - pa
    }
  })
  const totalReal = lista.reduce((s, v) => s + (v.realizado || 0), 0)
  const ativos    = lista.filter(v =>  v.ativo).length
  const inativos  = lista.filter(v => !v.ativo).length

  const setT = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val }
  setT('vend-stat-total',   BRL(totalReal))
  setT('vend-stat-count',   lista.length)
  setT('vend-stat-ativos',  ativos)
  setT('vend-stat-inativos',inativos)

  const countEl = document.getElementById('vend-module-count')
  if (countEl) countEl.textContent = lista.length + ' vendedor' + (lista.length !== 1 ? 'es' : '')

  const iconPessoa = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a3068" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`

  const cards = lista.map(v => {
    const loja     = LOJAS.find(l => l.id === v.lojaId)
    const p        = pct(v.realizado, v.meta)
    const cor      = p >= 100 ? '#1a9460' : p >= 80 ? '#b55a07' : '#842029'
    const ativo    = v.ativo !== false
    const temDados = v.realizado > 0

    const desc = `Meta: ${BRL(v.meta)} &nbsp;·&nbsp; Realizado: ${temDados ? BRL(v.realizado) : '—'}` +
                 (loja ? `<br><span style="font-size:11px;color:var(--sub)">Loja: ${loja.nome}</span>` : '')

    const statusTag = ativo
      ? `<span class="card-tag" style="background:rgba(45,191,126,.13);color:#1a7a52;border:1px solid rgba(45,191,126,.3)">● Ativo</span>`
      : `<span class="card-tag" style="background:rgba(220,53,69,.10);color:#842029;border:1px solid rgba(220,53,69,.25)">● Inativo</span>`

    const pDisplay = temDados
      ? `<span style="font-size:15px;font-weight:700;color:${cor}">${R(p, 1)}%</span>`
      : `<span style="font-size:13px;color:var(--sub)">—</span>`

    const progHTML = `<div class="prog-wrap" style="margin:.5rem 0 0"><div class="prog-bar" style="width:${Math.min(p,100)}%;background:${progColor(p)}"></div></div>`

    let kpisHTML = ''
    if (temDados) {
      const falta    = v.meta - v.realizado
      const faltaStr = falta <= 0
        ? `<span style="color:#1a9460;font-weight:700">Bateu! ✓</span>`
        : BRL(falta)
      const rank = lista.filter(x => x.ativo && x.realizado > 0)
                        .sort((a,b) => pct(b.realizado,b.meta) - pct(a.realizado,a.meta))
                        .findIndex(x => x.id === v.id) + 1
      const rankStr = rank > 0 ? `${rank}º` : '—'

      kpisHTML = `
        <div class="loja-kpis">
          <div class="loja-kpi"><span class="loja-kpi-label">Realizado</span><span class="loja-kpi-value">${BRL(v.realizado)}</span></div>
          <div class="loja-kpi"><span class="loja-kpi-label">Falta p/ Meta</span><span class="loja-kpi-value">${faltaStr}</span></div>
          <div class="loja-kpi"><span class="loja-kpi-label">Ranking</span><span class="loja-kpi-value">${rankStr}</span></div>
        </div>`
    }

    return `<div class="vend-card" style="${ativo ? '' : 'opacity:.7'}">
      <div class="card-top">
        <div class="card-icon navy">${iconPessoa}</div>
        <div class="card-info">
          <p class="card-title">${v.nome}</p>
          <p class="card-desc">${desc}</p>
          ${progHTML}
        </div>
      </div>
      ${kpisHTML}
      <div class="card-meta" style="margin-top:${temDados ? '.25rem' : '.5rem'}">
        <span class="card-tag vend">${v.cargo}</span>
        ${statusTag}
        <div style="margin-left:auto">${pDisplay}</div>
      </div>
    </div>`
  }).join('')

  const grid = document.getElementById('vend-cards-grid')
  if (grid) grid.innerHTML = cards || `<p style="color:var(--sub);font-size:13px;grid-column:1/-1">Nenhum vendedor encontrado.</p>`
}
