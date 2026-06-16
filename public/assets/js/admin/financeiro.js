// ── Admin Financeiro ──
// Dependências: state.js

function _finPagarGoPage(p) { _finPagarPage = p; renderFinanceiro(true) }

function renderFinanceiro(keepPage) {
  if (!keepPage) _finPagarPage = 1

  const busca   = (document.getElementById('fin-busca')?.value || '').toLowerCase()
  const filtSt  = document.getElementById('fin-filtro-status')?.value || ''
  const ordenar = document.getElementById('fin-ordenar')?.value || 'venc-asc'
  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }

  const pagarAberto = CONTAS_PAGAR.filter(c => c.status !== 'pago')
  const totalPagar  = pagarAberto.reduce((s, c) => s + c.valor, 0)
  const vencidos    = pagarAberto.filter(c => c.status === 'vencido').length
  setText('fin-total-pagar',  BRL(totalPagar))
  setText('fin-count-pagar',  `${pagarAberto.length} título${pagarAberto.length !== 1 ? 's' : ''} em aberto${vencidos ? ` · ${vencidos} vencido${vencidos !== 1 ? 's' : ''}` : ''}`)

  let lista = CONTAS_PAGAR.filter(c => {
    if (filtSt && c.status !== filtSt) return false
    if (busca && !(c.duplicata.toLowerCase().includes(busca) || c.codForn.toLowerCase().includes(busca) || c.descForn.toLowerCase().includes(busca) || c.despesa.toLowerCase().includes(busca))) return false
    return true
  })
  lista = [...lista].sort((a, b) => {
    switch (ordenar) {
      case 'venc-asc':   return a.vencimento.localeCompare(b.vencimento)
      case 'venc-desc':  return b.vencimento.localeCompare(a.vencimento)
      case 'valor-desc': return b.valor - a.valor
      case 'valor-asc':  return a.valor - b.valor
      case 'forn-asc':   return a.descForn.localeCompare(b.descForn, 'pt-BR')
      default:           return a.vencimento.localeCompare(b.vencimento)
    }
  })

  const total      = lista.length
  const totalPages = Math.max(1, Math.ceil(total / _finPagarPerPg))
  if (_finPagarPage > totalPages) _finPagarPage = totalPages
  const inicio = (_finPagarPage - 1) * _finPagarPerPg
  const pagina = lista.slice(inicio, inicio + _finPagarPerPg)

  const STATUS_CFG = {
    a_vencer: { label:'A Vencer', bg:'rgba(245,158,11,.12)', color:'#92400e', border:'rgba(245,158,11,.3)'  },
    vencido:  { label:'Vencido',  bg:'rgba(220,53,69,.10)',  color:'#842029', border:'rgba(220,53,69,.25)'  },
    pago:     { label:'Pago',     bg:'rgba(45,191,126,.12)', color:'#166534', border:'rgba(45,191,126,.3)'  },
  }

  const tbody = document.getElementById('fin-pagar-tbody')
  if (!tbody) return

  if (!pagina.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum registro encontrado.</td></tr>`
  } else {
    tbody.innerHTML = pagina.map(c => {
      const st    = STATUS_CFG[c.status] || STATUS_CFG.a_vencer
      const badge = `<span style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:600;background:${st.bg};color:${st.color};border:1px solid ${st.border}">${st.label}</span>`
      return `<tr>
        <td style="font-weight:600;font-family:monospace;font-size:12px">${c.duplicata}</td>
        <td><span class="badge badge-navy" style="font-size:11px">${c.codForn}</span></td>
        <td style="font-size:13px;font-weight:500;max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.descForn}</td>
        <td style="font-size:12px;color:var(--sub);white-space:nowrap">${c.despesa}</td>
        <td style="white-space:nowrap;font-size:12px">${fmtDate(c.emissao)}</td>
        <td style="white-space:nowrap;font-size:12px;font-weight:600;${c.status==='vencido'?'color:#dc3545':''}">${fmtDate(c.vencimento)}</td>
        <td class="num" style="font-weight:700">${BRL(c.valor)}</td>
        <td>${badge}</td>
      </tr>`
    }).join('')
  }

  const totalFiltrado = lista.reduce((s, c) => s + c.valor, 0)
  setText('fin-pagar-count', `${inicio + 1}–${Math.min(inicio + _finPagarPerPg, total)} de ${total} registro${total !== 1 ? 's' : ''}`)
  setText('fin-pagar-total', `Total filtrado: ${BRL(totalFiltrado)}`)

  const pgEl = document.getElementById('fin-pagar-pagination')
  if (!pgEl) return
  const btnStyle = (active) =>
    `style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid ${active ? 'var(--navy)' : 'var(--border)'};background:${active ? 'var(--navy)' : 'transparent'};color:${active ? '#fff' : 'var(--sub)'};font-family:inherit;font-size:12px;font-weight:600;cursor:${active ? 'default' : 'pointer'};transition:all .15s"`
  const navBtnStyle = (disabled) =>
    `style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid var(--border);background:transparent;color:${disabled ? 'rgba(108,117,125,.35)' : 'var(--sub)'};font-family:inherit;font-size:13px;cursor:${disabled ? 'default' : 'pointer'};pointer-events:${disabled ? 'none' : 'auto'};transition:all .15s"`

  let pages = ''
  pages += `<button ${navBtnStyle(_finPagarPage === 1)} onclick="_finPagarGoPage(${_finPagarPage - 1})">‹</button>`
  const half = 2
  let start = Math.max(1, _finPagarPage - half)
  let end   = Math.min(totalPages, start + 4)
  start = Math.max(1, end - 4)
  if (start > 1) pages += `<button ${btnStyle(false)} onclick="_finPagarGoPage(1)">1</button>${start > 2 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : ''}`
  for (let i = start; i <= end; i++) {
    pages += `<button ${btnStyle(i === _finPagarPage)} onclick="_finPagarGoPage(${i})">${i}</button>`
  }
  if (end < totalPages) pages += `${end < totalPages - 1 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : ''}<button ${btnStyle(false)} onclick="_finPagarGoPage(${totalPages})">${totalPages}</button>`
  pages += `<button ${navBtnStyle(_finPagarPage === totalPages)} onclick="_finPagarGoPage(${_finPagarPage + 1})">›</button>`
  pgEl.innerHTML = pages
}

function finTab(painel, btn) {
  ['pagar','receber','caixa','saldo'].forEach(p => {
    const el = document.getElementById('fin-panel-' + p)
    if (el) el.style.display = p === painel ? '' : 'none'
  })
  document.querySelectorAll('#finTabs .fin-tab').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
  if (painel === 'pagar')   renderFinanceiro()
  if (painel === 'receber') renderReceber()
  if (painel === 'caixa')   renderCaixaLoja()
  if (painel === 'saldo')   renderSaldo()
}

function _recGoPage(p) { _recPage = p; renderReceber(true) }

function renderReceber(keepPage) {
  if (!keepPage) _recPage = 1
  const filtTipo = document.getElementById('rec-filtro-tipo')?.value  || ''
  const filtSt   = document.getElementById('rec-filtro-status')?.value || ''
  const ordenar  = document.getElementById('rec-ordenar')?.value      || 'venc-asc'
  const setText  = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }

  const tiposCartao = ['Cartão de Crédito','Cartão de Débito']
  const abertos = CONTAS_RECEBER.filter(c => c.status !== 'pago')
  const totalGeral  = abertos.reduce((s,c) => s + c.valor, 0)
  const totalCartao = abertos.filter(c => tiposCartao.includes(c.documento)).reduce((s,c) => s + c.valor, 0)
  const totalOutros = abertos.filter(c => !tiposCartao.includes(c.documento)).reduce((s,c) => s + c.valor, 0)
  setText('rec-total-geral',  BRL(totalGeral))
  setText('rec-count-geral',  `${abertos.length} título${abertos.length !== 1 ? 's' : ''} em aberto`)
  setText('rec-total-cartao', BRL(totalCartao))
  setText('rec-count-cartao', `${abertos.filter(c=>tiposCartao.includes(c.documento)).length} título${abertos.filter(c=>tiposCartao.includes(c.documento)).length!==1?'s':''}`)
  setText('rec-total-outros', BRL(totalOutros))
  setText('rec-count-outros', `${abertos.filter(c=>!tiposCartao.includes(c.documento)).length} título${abertos.filter(c=>!tiposCartao.includes(c.documento)).length!==1?'s':''}`)

  let lista = CONTAS_RECEBER.filter(c => {
    if (filtTipo && c.documento !== filtTipo) return false
    if (filtSt   && c.status   !== filtSt)   return false
    return true
  })
  lista = [...lista].sort((a,b) => {
    switch (ordenar) {
      case 'venc-asc':   return a.vencimento.localeCompare(b.vencimento)
      case 'venc-desc':  return b.vencimento.localeCompare(a.vencimento)
      case 'valor-desc': return b.valor - a.valor
      case 'valor-asc':  return a.valor - b.valor
      default:           return a.vencimento.localeCompare(b.vencimento)
    }
  })

  const total      = lista.length
  const totalPages = Math.max(1, Math.ceil(total / _recPerPg))
  if (_recPage > totalPages) _recPage = totalPages
  const inicio = (_recPage - 1) * _recPerPg
  const pagina = lista.slice(inicio, inicio + _recPerPg)

  const DOC_ICON = { 'Cartão de Crédito':'💳','Cartão de Débito':'💳','Boleto':'📄','PIX':'⚡','Crediário':'🤝' }

  const tbody = document.getElementById('rec-tbody')
  if (!tbody) return
  if (!pagina.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum registro encontrado.</td></tr>`
  } else {
    tbody.innerHTML = pagina.map(c => {
      const icon = DOC_ICON[c.documento] || '📋'
      return `<tr>
        <td style="font-size:12px;font-weight:600;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis">${c.empresa}</td>
        <td style="font-family:monospace;font-size:12px;font-weight:600">${c.fatura}</td>
        <td style="text-align:center"><span class="badge badge-navy" style="font-size:11px">${c.parcela}</span></td>
        <td style="font-family:monospace;font-size:12px;color:var(--sub)">${c.codCliente}</td>
        <td style="font-size:12px;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.dsCliente}</td>
        <td style="font-size:12px;white-space:nowrap">${icon} ${c.documento}</td>
        <td style="white-space:nowrap;font-size:12px">${fmtDate(c.emissao)}</td>
        <td style="white-space:nowrap;font-size:12px;font-weight:600">${fmtDate(c.vencimento)}</td>
        <td class="num" style="font-weight:700">${BRL(c.valor)}</td>
      </tr>`
    }).join('')
  }

  const totalFiltrado = lista.reduce((s,c) => s + c.valor, 0)
  setText('rec-count', `${inicio+1}–${Math.min(inicio+_recPerPg,total)} de ${total} registro${total!==1?'s':''}`)
  setText('rec-total', `Total filtrado: ${BRL(totalFiltrado)}`)

  const pgEl = document.getElementById('rec-pagination')
  if (!pgEl) return
  const btnS = (active) =>
    `style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid ${active?'var(--navy)':'var(--border)'};background:${active?'var(--navy)':'transparent'};color:${active?'#fff':'var(--sub)'};font-family:inherit;font-size:12px;font-weight:600;cursor:${active?'default':'pointer'};transition:all .15s"`
  const navS = (dis) =>
    `style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid var(--border);background:transparent;color:${dis?'rgba(108,117,125,.35)':'var(--sub)'};font-family:inherit;font-size:13px;cursor:${dis?'default':'pointer'};pointer-events:${dis?'none':'auto'}"`
  const totalPages2 = Math.max(1, Math.ceil(total/_recPerPg))
  let pg = `<button ${navS(_recPage===1)} onclick="_recGoPage(${_recPage-1})">‹</button>`
  let s=Math.max(1,_recPage-2), e=Math.min(totalPages2,s+4); s=Math.max(1,e-4)
  if (s>1) pg+=`<button ${btnS(false)} onclick="_recGoPage(1)">1</button>${s>2?'<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>':''}`
  for(let i=s;i<=e;i++) pg+=`<button ${btnS(i===_recPage)} onclick="_recGoPage(${i})">${i}</button>`
  if(e<totalPages2) pg+=`${e<totalPages2-1?'<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>':''}<button ${btnS(false)} onclick="_recGoPage(${totalPages2})">${totalPages2}</button>`
  pg+=`<button ${navS(_recPage===totalPages2)} onclick="_recGoPage(${_recPage+1})">›</button>`
  pgEl.innerHTML = pg
}

function renderSaldo() {
  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }

  const total = SALDOS_BANCO.reduce((s,b) => s + b.saldo, 0)
  const maior = SALDOS_BANCO.reduce((m,b) => b.saldo > m.saldo ? b : m, SALDOS_BANCO[0])
  const bancos = [...new Set(SALDOS_BANCO.map(b => b.banco))].length

  setText('sld-total',      BRL(total))
  setText('sld-count',      `${SALDOS_BANCO.length} empresa${SALDOS_BANCO.length!==1?'s':''}`)
  setText('sld-maior',      BRL(maior.saldo))
  setText('sld-maior-emp',  maior.empresa)
  setText('sld-empresas',   SALDOS_BANCO.length)
  setText('sld-bancos',     `${bancos} banco${bancos!==1?'s':''} distintos`)

  const tbody = document.getElementById('sld-tbody')
  if (!tbody) return

  const sorted = [...SALDOS_BANCO].sort((a,b) => b.saldo - a.saldo)
  tbody.innerHTML = sorted.map(b => {
    const p = total > 0 ? (b.saldo / total * 100) : 0
    const barColor = b.saldo === maior.saldo ? 'var(--green)' : 'var(--navy)'
    return `<tr>
      <td style="font-size:13px;font-weight:600">${b.empresa}</td>
      <td style="font-family:monospace;font-size:12px;color:var(--sub)">${b.cnpj}</td>
      <td style="font-size:13px">${b.banco}</td>
      <td style="font-size:12px;color:var(--sub)">${b.agencia}</td>
      <td style="font-family:monospace;font-size:12px">${b.conta}</td>
      <td><span class="badge badge-navy" style="font-size:11px">${b.tipo}</span></td>
      <td class="num" style="font-weight:700">${BRL(b.saldo)}</td>
      <td style="min-width:120px">
        <div style="display:flex;align-items:center;gap:6px">
          <div style="flex:1;height:6px;border-radius:99px;background:var(--border);overflow:hidden">
            <div style="width:${p.toFixed(1)}%;height:100%;border-radius:99px;background:${barColor};transition:width .4s"></div>
          </div>
          <span style="font-size:11px;font-weight:700;color:var(--sub);min-width:32px;text-align:right">${R(p,1)}%</span>
        </div>
      </td>
    </tr>`
  }).join('')

  setText('sld-table-count', `${SALDOS_BANCO.length} empresa${SALDOS_BANCO.length!==1?'s':''}`)
  setText('sld-table-total', `Total: ${BRL(total)}`)
}

function renderCaixaLoja() {
  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  const fmtData = d => { if (!d) return '—'; const [y,m,dia] = d.split('-'); return `${dia}/${m}/${y}` }

  const busca       = (document.getElementById('cx-busca')?.value || '').toLowerCase()
  const filtLoja    = document.getElementById('cx-filtro-loja')?.value    || ''
  const filtDespesa = document.getElementById('cx-filtro-despesa')?.value || ''
  const ordenar     = document.getElementById('cx-ordenar')?.value        || 'data-desc'

  // popular selects na primeira chamada
  const selLoja = document.getElementById('cx-filtro-loja')
  if (selLoja && selLoja.options.length <= 1) {
    const lojas = [...new Set(LANCTOS_CAIXA_LOJA.map(l => l.loja))].sort()
    lojas.forEach(l => { const o = document.createElement('option'); o.value = l; o.textContent = l; selLoja.appendChild(o) })
  }
  const selDesp = document.getElementById('cx-filtro-despesa')
  if (selDesp && selDesp.options.length <= 1) {
    const despesas = [...new Set(LANCTOS_CAIXA_LOJA.map(l => l.expenseName))].sort()
    despesas.forEach(d => { const o = document.createElement('option'); o.value = d; o.textContent = d; selDesp.appendChild(o) })
  }

  let lista = LANCTOS_CAIXA_LOJA.filter(l => {
    if (filtLoja    && l.loja        !== filtLoja)    return false
    if (filtDespesa && l.expenseName !== filtDespesa) return false
    if (busca && !(l.supplierName.toLowerCase().includes(busca) || l.expenseName.toLowerCase().includes(busca) || String(l.duplicateCode).includes(busca))) return false
    return true
  })

  lista = [...lista].sort((a, b) => {
    switch (ordenar) {
      case 'data-desc':  return b.entryDate.localeCompare(a.entryDate)
      case 'data-asc':   return a.entryDate.localeCompare(b.entryDate)
      case 'valor-desc': return b.paidValue - a.paidValue
      case 'valor-asc':  return a.paidValue - b.paidValue
      case 'loja-asc':   return a.loja.localeCompare(b.loja, 'pt-BR')
      default:           return b.entryDate.localeCompare(a.entryDate)
    }
  })

  const totalPago    = lista.reduce((s, l) => s + l.paidValue, 0)
  const totalJuros   = lista.reduce((s, l) => s + l.feesValue, 0)
  const totalDesc    = lista.reduce((s, l) => s + l.discountValue, 0)
  const lojas        = new Set(lista.map(l => l.loja)).size

  setText('cx-total-lanctos', lista.length || '0')
  setText('cx-sub-lanctos',   `Inclusão Via Caixa`)
  setText('cx-valor-pago',    BRL(totalPago))
  setText('cx-sub-pago',      `${lista.length} lançamento${lista.length !== 1 ? 's' : ''}`)
  setText('cx-lojas',         lojas || '0')
  setText('cx-fees',          `+${BRL(totalJuros)} / -${BRL(totalDesc)}`)
  setText('cx-sub-fees',      `Juros / Desconto`)

  const tbody = document.getElementById('cx-tbody')
  if (!tbody) return

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="12" style="text-align:center;padding:2rem;color:var(--sub);font-size:13px">Nenhum lançamento encontrado.</td></tr>`
    setText('cx-table-count', '0 lançamentos')
    setText('cx-table-total', '')
    return
  }

  tbody.innerHTML = lista.map(l => `<tr>
    <td style="font-size:12px;font-weight:600;white-space:nowrap">${l.branchCode} · ${l.loja}</td>
    <td style="font-family:monospace;font-size:12px;color:var(--sub)">${l.duplicateCode}</td>
    <td style="font-size:12px;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${l.supplierName}">${l.supplierName}</td>
    <td style="font-size:12px"><span style="background:rgba(99,102,241,.08);color:#6366f1;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:600">${l.expenseName}</span></td>
    <td style="font-size:12px;white-space:nowrap">${fmtData(l.entryDate)}</td>
    <td class="num" style="font-size:12px">${BRL(l.duplicateValue)}</td>
    <td class="num" style="font-size:12px;color:${l.feesValue > 0 ? 'var(--red)' : 'var(--sub)'}">${l.feesValue > 0 ? BRL(l.feesValue) : '—'}</td>
    <td class="num" style="font-size:12px;color:${l.discountValue > 0 ? 'var(--green)' : 'var(--sub)'}">${l.discountValue > 0 ? BRL(l.discountValue) : '—'}</td>
    <td class="num" style="font-size:13px;font-weight:700">${BRL(l.paidValue)}</td>
    <td style="font-size:12px;color:var(--sub);text-align:center">${l.costCenterCode}</td>
    <td style="font-size:11px;color:var(--sub);white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis" title="${l.userInclusionName}">${l.userInclusionName}</td>
    <td><span style="background:rgba(45,191,126,.12);color:#166534;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:600">Liquidado</span></td>
  </tr>`).join('')

  setText('cx-table-count', `${lista.length} lançamento${lista.length !== 1 ? 's' : ''}`)
  setText('cx-table-total', `Total pago: ${BRL(totalPago)}`)
}
