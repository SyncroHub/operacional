// ── Admin Dashboard ──
// Dependências: state.js, auth.js

function _dashPgRender(containerId, page, total, goFn) {
  const el = document.getElementById(containerId)
  if (!el) return
  const pages = Math.max(1, Math.ceil(total / DASH_PG_SIZE))
  if (pages <= 1) { el.innerHTML = ''; return }
  const s = (page - 1) * DASH_PG_SIZE + 1
  const e = Math.min(page * DASH_PG_SIZE, total)
  const btn = 'min-width:28px;height:28px;border:1.5px solid var(--border);border-radius:6px;font-family:inherit;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 5px;transition:all .15s;background:var(--white);color:var(--sub)'
  let btns = `<button onclick="${goFn}(${page-1})" ${page===1?'disabled':''} style="${btn};${page===1?'opacity:.4;cursor:not-allowed':''}">&lt;</button>`
  for (let i = 1; i <= pages; i++) {
    const a = i === page
    btns += `<button onclick="${goFn}(${i})" style="${btn};background:${a?'var(--navy)':'var(--white)'};border-color:${a?'var(--navy)':'var(--border)'};color:${a?'#fff':'var(--sub)'};font-weight:${a?'600':'400'}">${i}</button>`
  }
  btns += `<button onclick="${goFn}(${page+1})" ${page===pages?'disabled':''} style="${btn};${page===pages?'opacity:.4;cursor:not-allowed':''}">&gt;</button>`
  el.innerHTML = `<span>${s}–${e} de ${total}</span><div style="display:flex;gap:3px">${btns}</div>`
}

function dashRankGoPage(p)   { _dashRankPage   = Math.max(1,p); renderDashboard() }
function dashBarrasGoPage(p) { _dashBarrasPage  = Math.max(1,p); renderDashboard() }
function dashVrankGoPage(p)  { _dashVrankPage   = Math.max(1,p); renderVendedorRanking() }
function dashPrankGoPage(p)  { _dashPrankPage   = Math.max(1,p); renderProdutosRanking() }
function dashAlerGoPage(p)   { _dashAlerPage    = Math.max(1,p); renderAlertas() }
function dashVencGoPage(p)   { _dashVencPage    = Math.max(1,p); renderContasVencidas() }

function renderDashboard() {
  const LV = getLojasVisiveis()
  const totalReal  = LV.reduce((s,l)=>s+l.realizado,0)
  const totalMeta  = LV.reduce((s,l)=>s+l.meta,0)
  const ativas     = LV.filter(l=>l.ativo)
  const vendAtivos = VENDEDORES.filter(v=>v.ativo && LV.some(l=>l.id===v.lojaId)).length
  const atingMedio = pct(totalReal,totalMeta)

  document.getElementById('dash-total').textContent  = BRL(totalReal)
  document.getElementById('dash-lojas').textContent  = ativas.length+' / '+LV.length
  document.getElementById('dash-vend').textContent   = vendAtivos
  document.getElementById('dash-ating').textContent  = R(atingMedio)+'%'
  document.getElementById('dash-ranking-count').textContent = LV.length+' lojas'

  // Ranking
  const sorted    = [...LV].sort((a,b)=>b.realizado-a.realizado)
  const rankStart = (_dashRankPage - 1) * DASH_PG_SIZE
  const rankPage  = sorted.slice(rankStart, rankStart + DASH_PG_SIZE)
  document.getElementById('dash-ranking-body').innerHTML = rankPage.map((l,i)=>{
    const globalIdx = rankStart + i
    const p  = pct(l.realizado,l.meta)
    const rc = globalIdx===0?'#f59e0b':globalIdx===1?'#6c757d':globalIdx===2?'#cd7f32':'var(--sub)'
    return `<tr>
      <td style="text-align:center;font-weight:700;color:${rc};font-size:13px">${globalIdx+1}</td>
      <td style="font-size:12px;font-weight:600">${l.nome}<br><span style="font-size:11px;font-weight:400;color:var(--sub)">${l.cidade} · ${l.uf}</span></td>
      <td class="num" style="font-size:12px;font-weight:600">${BRL(l.realizado)}</td>
      <td class="num" style="font-size:12px;color:var(--sub)">${BRL(l.meta)}</td>
      <td class="num"><span class="badge ${progBadge(p)}">${R(p)}%</span></td>
    </tr>`
  }).join('')
  _dashPgRender('dash-ranking-pg', _dashRankPage, sorted.length, 'dashRankGoPage')

  // Barras
  const sortedBarras = [...LV].sort((a,b)=>b.realizado-a.realizado)
  const barrasStart  = (_dashBarrasPage - 1) * DASH_PG_SIZE
  const barrasPage   = sortedBarras.slice(barrasStart, barrasStart + DASH_PG_SIZE)
  const maxReal      = barrasPage.length > 0 ? Math.max(...barrasPage.map(l=>l.realizado)) : 1
  document.getElementById('dash-barras').innerHTML = barrasPage.map(l=>{
    const p    = pct(l.realizado,l.meta)
    const barW = (l.realizado/maxReal)*100
    const metW = Math.min((l.meta/maxReal)*100,100)
    return `<div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-size:12px;font-weight:600;color:var(--navy)">${l.nome}</span>
          ${!l.ativo?'<span class="badge badge-gray" style="font-size:10px">Inativa</span>':''}
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:11px;color:var(--sub)">${BRL(l.realizado)}</span>
          <span class="badge ${progBadge(p)}">${R(p)}%</span>
        </div>
      </div>
      <div style="position:relative;height:8px;border-radius:99px;background:var(--border)">
        <div style="height:100%;width:${barW}%;border-radius:99px;background:${progColor(p)};transition:width .5s"></div>
        <div style="position:absolute;top:-3px;bottom:-3px;left:${metW}%;width:2px;background:rgba(108,117,125,.5);border-radius:99px" title="Meta: ${BRL(l.meta)}"></div>
      </div>
      <div style="font-size:10px;color:var(--sub);margin-top:3px">Meta: ${BRL(l.meta)}</div>
    </div>`
  }).join('')
  _dashPgRender('dash-barras-pg', _dashBarrasPage, sortedBarras.length, 'dashBarrasGoPage')

  try {
    // ── Linha financeiro ──
    if (userPages.has('financeiro')) {
      const finRow = document.getElementById('dash-fin-row')
      if (finRow) finRow.style.display = ''
      const cpVenc  = CONTAS_PAGAR.filter(function(c){return c.status==='vencido'})
      const cpAven  = CONTAS_PAGAR.filter(function(c){return c.status==='a_vencer'})
      const crPend  = CONTAS_RECEBER.filter(function(c){return c.status!=='pago'})
      const saldoTot = SALDOS_BANCO.reduce(function(s,b){return s+b.saldo},0)
      const cpVencVal = cpVenc.reduce(function(s,c){return s+c.valor},0)
      const cpAvenVal = cpAven.reduce(function(s,c){return s+c.valor},0)
      const crPendVal = crPend.reduce(function(s,c){return s+c.valor},0)
      document.getElementById('dash-saldo').textContent     = BRL(saldoTot)
      document.getElementById('dash-cp-venc').textContent   = BRL(cpVencVal)
      document.getElementById('dash-cp-venc-ct').textContent = cpVenc.length + ' título' + (cpVenc.length!==1?'s':'')
      document.getElementById('dash-cp-aven').textContent   = BRL(cpAvenVal)
      document.getElementById('dash-cp-aven-ct').textContent = cpAven.length + ' título' + (cpAven.length!==1?'s':'')
      document.getElementById('dash-cr-pend').textContent   = BRL(crPendVal)
      document.getElementById('dash-cr-pend-ct').textContent = crPend.length + ' título' + (crPend.length!==1?'s':'')
      const vencPanel = document.getElementById('dash-vencidas-panel')
      if (vencPanel) vencPanel.style.display = ''
      renderContasVencidas()
    }

    // ── Faturamento breakdown ──
    var fatBrkBody = document.getElementById('dash-fat-breakdown')
    if (fatBrkBody && typeof NF_DATA !== 'undefined') {
      var fatCats = {
        vendas:         { val:0, ct:0, label:'Vendas',                 color:'#2dbf7e', bg:'rgba(45,191,126,.12)'  },
        transf:         { val:0, ct:0, label:'Transferências',         color:'#7c3aed', bg:'rgba(124,58,237,.10)'  },
        compra:         { val:0, ct:0, label:'Compra',                 color:'#f59e0b', bg:'rgba(245,158,11,.10)'  },
        dev_venda:      { val:0, ct:0, label:'Devolução Venda',        color:'#ef4444', bg:'rgba(239,68,68,.10)'   },
        dev_fornecedor: { val:0, ct:0, label:'Devolução Fornecedor',   color:'#f97316', bg:'rgba(249,115,22,.10)'  },
        outras:         { val:0, ct:0, label:'Outras Entradas/Saídas', color:'#64748b', bg:'rgba(100,116,139,.10)' }
      }
      function _dashFatMod(r) {
        var dest = r.d || ''
        if (/^\d*11\d*\s|LFSP|CALCADOS E ACESSORIOS/i.test(dest)) return 'transf'
        if (r.op === 'S' && r.org === '1') return 'vendas'
        if (r.op === 'E' && r.org === '1') return 'dev_venda'
        if (r.op === 'E' && r.org === '2') return 'compra'
        if (r.op === 'S' && r.org === '2') return 'dev_fornecedor'
        return 'outras'
      }
      NF_DATA.forEach(function(r) {
        var cat = _dashFatMod(r)
        fatCats[cat].val += (r.vl || 0)
        fatCats[cat].ct++
      })
      var totalFatVal  = Object.values(fatCats).reduce(function(s,c){return s+c.val},0)
      var totalFatNotas= Object.values(fatCats).reduce(function(s,c){return s+c.ct},0)
      var totalNotasEl = document.getElementById('dash-fat-total-notas')
      var totalValEl   = document.getElementById('dash-fat-total-val')
      if (totalNotasEl) totalNotasEl.textContent = totalFatNotas + ' notas'
      if (totalValEl)   totalValEl.textContent   = BRL(totalFatVal)
      fatBrkBody.innerHTML = Object.values(fatCats).map(function(d) {
        var pctVal = totalFatVal > 0 ? (d.val / totalFatVal * 100) : 0
        return '<div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">' +
            '<div style="display:flex;align-items:center;gap:8px;min-width:0">' +
              '<span style="width:8px;height:8px;border-radius:50%;background:'+d.color+';display:inline-block;flex-shrink:0"></span>' +
              '<span style="font-size:12px;font-weight:600;color:var(--navy);white-space:nowrap">'+d.label+'</span>' +
              '<span style="font-size:11px;color:var(--sub);white-space:nowrap">'+d.ct+' nota'+(d.ct!==1?'s':'')+'</span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
              '<span style="font-size:12px;font-weight:600">'+BRL(d.val)+'</span>' +
              '<span style="font-size:11px;color:var(--sub);min-width:38px;text-align:right">'+pctVal.toFixed(1)+'%</span>' +
            '</div>' +
          '</div>' +
          '<div style="height:5px;border-radius:99px;background:var(--border);margin-bottom:2px">' +
            '<div style="height:100%;width:'+pctVal+'%;border-radius:99px;background:'+d.color+';transition:width .5s"></div>' +
          '</div>' +
        '</div>'
      }).join('')
    }

    // ── Comunicados recentes ──
    renderAlertas()
  } catch(e) { console.warn('dash extras:', e) }

  renderVendedorRanking()
  renderProdutosRanking()
  renderProdAlertas()
}

function renderVendedorRanking() {
  const LV    = getLojasVisiveis()
  const todos = VENDEDORES
    .filter(v => v.ativo && v.realizado > 0 && LV.some(l => l.id === v.lojaId))
    .sort((a, b) => b.realizado - a.realizado)

  const vrankStart = (_dashVrankPage - 1) * DASH_PG_SIZE
  const lista      = todos.slice(vrankStart, vrankStart + DASH_PG_SIZE)

  document.getElementById('dash-vrank-count').textContent = todos.length + ' vendedor' + (todos.length !== 1 ? 'es' : '')
  document.getElementById('dash-vrank-body').innerHTML = todos.length === 0
    ? `<tr><td colspan="5" style="text-align:center;color:var(--sub);padding:1.5rem;font-size:13px">Nenhum vendedor com venda no período.</td></tr>`
    : lista.map((v, i) => {
        const globalIdx = vrankStart + i
        const loja = LOJAS.find(l => l.id === v.lojaId)
        const p    = pct(v.realizado, v.meta)
        const rc   = globalIdx === 0 ? '#f59e0b' : globalIdx === 1 ? '#6c757d' : globalIdx === 2 ? '#cd7f32' : 'var(--sub)'
        return `<tr>
          <td style="text-align:center;font-weight:700;color:${rc};font-size:13px">${globalIdx + 1}</td>
          <td style="font-size:12px;font-weight:600">${v.nome}<br>
            <span style="font-size:11px;font-weight:400;color:var(--sub)">${v.cargo}</span>
          </td>
          <td style="font-size:11px;color:var(--sub);max-width:110px;white-space:normal;line-height:1.3">${loja?.nome.replace('OUTLET ', '') || '—'}</td>
          <td class="num" style="font-size:12px;font-weight:600">${BRL(v.realizado)}</td>
          <td class="num"><span class="badge ${progBadge(p)}">${R(p)}%</span></td>
        </tr>`
      }).join('')
  _dashPgRender('dash-vrank-pg', _dashVrankPage, todos.length, 'dashVrankGoPage')
}

function renderProdutosRanking() {
  const sorted     = [...PRODUTOS].sort((a, b) => b.qtdVendidos - a.qtdVendidos)
  const prankStart = (_dashPrankPage - 1) * DASH_PG_SIZE
  const lista      = sorted.slice(prankStart, prankStart + DASH_PG_SIZE)
  document.getElementById('dash-prank-count').textContent = sorted.length + ' produto' + (sorted.length !== 1 ? 's' : '')
  document.getElementById('dash-prank-body').innerHTML = sorted.length === 0
    ? `<tr><td colspan="5" style="text-align:center;color:var(--sub);padding:1.5rem;font-size:13px">Sem dados de produto.</td></tr>`
    : lista.map((prod, i) => {
        const globalIdx = prankStart + i
        const rc        = globalIdx === 0 ? '#f59e0b' : globalIdx === 1 ? '#6c757d' : globalIdx === 2 ? '#cd7f32' : 'var(--sub)'
        const estColor  = prod.qtdEstoque < 100 ? '#ef4444' : prod.qtdEstoque < 200 ? 'var(--amber)' : 'var(--text)'
        const precoZero = !prod.preco || prod.preco === 0
        const precoTxt  = precoZero
          ? `<span style="font-size:11px;font-weight:700;color:#ef4444">R$ 0,00</span>`
          : `<span style="font-size:12px;font-weight:600;color:var(--navy)">${BRL(prod.preco)}</span>`
        return `<tr>
          <td style="text-align:center;font-weight:700;color:${rc};font-size:13px">${globalIdx + 1}</td>
          <td style="font-size:12px;font-weight:600;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${prod.nome}">${prod.nome}</td>
          <td class="num">${precoTxt}</td>
          <td class="num" style="font-size:12px;font-weight:600;color:var(--navy)">${prod.qtdVendidos.toLocaleString('pt-BR')}</td>
          <td class="num" style="font-size:12px;font-weight:600;color:${estColor}">${prod.qtdEstoque.toLocaleString('pt-BR')}</td>
        </tr>`
      }).join('')
  _dashPgRender('dash-prank-pg', _dashPrankPage, sorted.length, 'dashPrankGoPage')
}

function renderProdAlertas() {
  const panel = document.getElementById('dash-prod-aler-panel')
  if (!panel) return
  if (!userPages.has('produto')) { panel.style.display = 'none'; return }
  const alertas = PRODUTOS.filter(p => p.ativo && (!p.preco || !p.custo))
  const badge   = document.getElementById('dash-prod-aler-badge')
  if (badge) badge.textContent = alertas.length + ' produto' + (alertas.length !== 1 ? 's' : '')
  panel.style.display = alertas.length > 0 ? '' : 'none'
  const tbody = document.getElementById('dash-prod-aler-body')
  if (!tbody) return
  const BRL_SM = n => 'R$ ' + Number(n||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
  tbody.innerHTML = alertas.map(p => {
    const semPreco = !p.preco || p.preco === 0
    const semCusto = !p.custo || p.custo === 0
    const motivos  = [semPreco && 'Full Price zerado', semCusto && 'Custo zerado'].filter(Boolean).join(' · ')
    return `<tr onmouseover="this.style.background='var(--bg)'" onmouseout="this.style.background=''">
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);font-size:11px;font-weight:600;color:var(--sub)">${p.ref||'—'}</td>
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);font-weight:600;font-size:12px">${p.nome}</td>
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);font-size:12px;color:var(--sub)">${p.cat}</td>
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);text-align:center;font-weight:600;font-size:12px;color:${semPreco?'#ef4444':'var(--navy)'}">
        ${semPreco ? '<span style="background:rgba(239,68,68,.08);padding:2px 8px;border-radius:6px">R$ 0,00</span>' : BRL_SM(p.preco)}
      </td>
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);text-align:center;font-weight:600;font-size:12px;color:${semCusto?'#ef4444':'var(--sub)'}">
        ${semCusto ? '<span style="background:rgba(239,68,68,.08);padding:2px 8px;border-radius:6px">R$ 0,00</span>' : BRL_SM(p.custo)}
      </td>
      <td style="padding:7px 12px;border-bottom:1px solid var(--border);text-align:center">
        <span style="font-size:10px;font-weight:600;color:#ef4444;background:rgba(239,68,68,.10);padding:2px 8px;border-radius:99px">${motivos}</span>
      </td>
    </tr>`
  }).join('')
}

function renderAlertas() {
  const alertasList  = document.getElementById('dash-alertas-list')
  const alertasCount = document.getElementById('dash-alertas-count')
  if (!alertasList) return
  const mineNotifs = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds || [])
  const unread = mineNotifs.filter(n => !(n.lidaPor || []).includes(currentUser.email)).length
  if (alertasCount) alertasCount.textContent = unread > 0 ? unread + ' não lido' + (unread !== 1 ? 's' : '') : mineNotifs.length + ' total'
  if (mineNotifs.length === 0) {
    alertasList.innerHTML = '<p style="font-size:13px;color:var(--sub);text-align:center;padding:1rem 0">Nenhum comunicado.</p>'
    _dashPgRender('dash-aler-pg', 1, 0, 'dashAlerGoPage')
    return
  }
  const alerStart = (_dashAlerPage - 1) * DASH_PG_SIZE
  const lista     = mineNotifs.slice(alerStart, alerStart + DASH_PG_SIZE)
  alertasList.innerHTML = lista.map(n => {
    const lida = (n.lidaPor || []).includes(currentUser.email)
    const dt   = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''
    const cor  = n.tipo === 'alerta' ? '#ef4444' : n.tipo === 'aviso' ? '#f59e0b' : '#1a3068'
    const bg   = n.tipo === 'alerta' ? 'rgba(239,68,68,.08)' : n.tipo === 'aviso' ? 'rgba(245,158,11,.08)' : 'rgba(26,48,104,.06)'
    return `<div style="padding:10px 12px;border-radius:8px;background:${bg};border-left:3px solid ${cor};opacity:${lida ? .6 : 1}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px">
        <span style="font-size:12px;font-weight:600;color:var(--navy)">${n.titulo || 'Comunicado'}</span>
        <span style="font-size:10px;color:var(--sub)">${dt}</span>
      </div>
      <p style="font-size:11px;color:var(--sub);margin:0;line-height:1.4">${(n.mensagem || '').slice(0, 90)}${(n.mensagem || '').length > 90 ? '…' : ''}</p>
    </div>`
  }).join('')
  _dashPgRender('dash-aler-pg', _dashAlerPage, mineNotifs.length, 'dashAlerGoPage')
}

function renderContasVencidas() {
  const cpVenc    = (typeof CONTAS_PAGAR !== 'undefined' ? CONTAS_PAGAR : []).filter(c => c.status === 'vencido')
  const vencBadge = document.getElementById('dash-venc-badge')
  if (vencBadge) vencBadge.textContent = cpVenc.length + ' vencida' + (cpVenc.length !== 1 ? 's' : '')
  const vencBody = document.getElementById('dash-vencidas-body')
  if (!vencBody) return
  const vencStart = (_dashVencPage - 1) * DASH_PG_SIZE
  const lista     = cpVenc.slice(vencStart, vencStart + DASH_PG_SIZE)
  vencBody.innerHTML = lista.map(c => `<tr onmouseover="this.style.background='var(--bg)'" onmouseout="this.style.background=''">
    <td style="padding:7px 12px;border-bottom:1px solid var(--border);font-weight:600">${c.duplicata}</td>
    <td style="padding:7px 12px;border-bottom:1px solid var(--border);color:var(--sub)">${c.descForn}</td>
    <td style="padding:7px 12px;border-bottom:1px solid var(--border);color:var(--sub)">${c.despesa}</td>
    <td style="padding:7px 12px;border-bottom:1px solid var(--border);text-align:center"><span style="background:rgba(239,68,68,.10);color:#ef4444;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:600">${c.vencimento}</span></td>
    <td style="padding:7px 12px;border-bottom:1px solid var(--border);text-align:right;font-weight:600;color:#ef4444">${BRL(c.valor)}</td>
  </tr>`).join('')
  _dashPgRender('dash-venc-pg', _dashVencPage, cpVenc.length, 'dashVencGoPage')
}
