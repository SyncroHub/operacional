// ── Admin Produto — Catálogo de Produtos ──
// Dependências: state.js (PRODUTOS, LOJAS), dashboard.js (_dashPgRender)

let _prodPage = 1

const _BRL_PROD = n => Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const _priceCell = n => n > 0 ? `<span style="font-size:12px;font-weight:600;color:var(--navy)">${_BRL_PROD(n)}</span>`
                              : `<span style="font-size:11px;color:var(--sub)">—</span>`

function _prodFiltrado() {
  const busca    = document.getElementById('prod-busca')?.value.toLowerCase().trim() || ''
  const catFiltro= document.getElementById('prod-cat')?.value    || 'all'
  const lojaFiltro = document.getElementById('prod-loja')?.value || 'all'
  const stFiltro = document.getElementById('prod-status')?.value || 'all'

  return PRODUTOS.filter(p => {
    if (catFiltro !== 'all' && p.cat !== catFiltro) return false
    if (lojaFiltro !== 'all') {
      const lojaId = parseInt(lojaFiltro)
      if (!(p.lojas||[]).includes(lojaId)) return false
    }
    if (stFiltro === 'ativo'   && !p.ativo) return false
    if (stFiltro === 'inativo' &&  p.ativo) return false
    if (busca && !p.nome.toLowerCase().includes(busca) && !(p.ref||'').toLowerCase().includes(busca) && !(p.forn||'').toLowerCase().includes(busca)) return false
    return true
  })
}

function renderProdutos() {
  _prodPage = 1
  _renderProdutosLojaOpts()
  _renderProdutosStats()
  _renderProdutosTabela()
}

function _renderProdutosLojaOpts() {
  const sel = document.getElementById('prod-loja')
  if (!sel) return
  const ativas = (LOJAS||[]).filter(l => l.ativa !== false).sort((a,b)=>a.nome.localeCompare(b.nome))
  sel.innerHTML = `<option value="all">Toda a rede</option>` +
    ativas.map(l => `<option value="${l.id}">${l.nome}</option>`).join('')
}

function _prodGoPage(p) {
  _prodPage = Math.max(1, p)
  _renderProdutosTabela()
}

function _renderProdutosStats() {
  const todos  = PRODUTOS
  const ativos = todos.filter(p => p.ativo)
  const zeroCusto = ativos.filter(p => !p.custo || p.custo === 0)
  const zeroPreco  = ativos.filter(p => !p.preco || p.preco === 0)
  const zeroSet   = new Set([...zeroCusto.map(p=>p.id), ...zeroPreco.map(p=>p.id)])

  const set = (id,v) => { const e=document.getElementById(id); if(e) e.textContent=v }
  set('prod-stat-total',  todos.length  + ' itens')
  set('prod-stat-ativos', ativos.length + ' ativos')
  set('prod-stat-zero',   zeroSet.size  + (zeroSet.size === 1 ? ' produto' : ' produtos'))
}

function _renderProdutosTabela() {
  const filtered = _prodFiltrado()
  const start    = (_prodPage - 1) * DASH_PG_SIZE
  const lista    = filtered.slice(start, start + DASH_PG_SIZE)

  const countEl = document.getElementById('prod-count')
  if (countEl) countEl.textContent = filtered.length + ' produto' + (filtered.length !== 1 ? 's' : '')

  const tbody = document.getElementById('prod-tbody')
  if (!tbody) return

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--sub);padding:2rem;font-size:13px">Nenhum produto encontrado.</td></tr>`
    _dashPgRender('prod-pg', 1, 0, '_prodGoPage')
    return
  }

  tbody.innerHTML = lista.map(p => {
    const estColor = p.qtdEstoque < 50 ? '#ef4444' : p.qtdEstoque < 100 ? 'var(--amber)' : 'var(--text)'
    const estBg    = p.qtdEstoque < 50 ? 'rgba(239,68,68,.08)' : p.qtdEstoque < 100 ? 'rgba(245,158,11,.08)' : 'transparent'
    const precoAlert = !p.preco || p.preco === 0
    const custoAlert = !p.custo || p.custo === 0
    return `<tr>
      <td style="font-size:11px;font-weight:600;color:var(--sub);white-space:nowrap">${p.ref||'—'}</td>
      <td style="font-size:12px;font-weight:600;max-width:200px">
        ${p.nome}
        <br><span style="font-size:10px;font-weight:400;color:var(--sub)">${p.forn||''}</span>
      </td>
      <td style="font-size:12px"><span class="badge badge-gray" style="font-size:10px">${p.cat}</span></td>
      <td style="font-size:11px;color:var(--sub)">${p.cor}</td>
      <td class="num">${precoAlert
        ? `<span style="font-size:11px;font-weight:700;color:#ef4444;background:rgba(239,68,68,.08);padding:2px 7px;border-radius:6px">R$ 0,00</span>`
        : _priceCell(p.preco)}</td>
      <td class="num">${_priceCell(p.precoOutlet)}</td>
      <td class="num">${_priceCell(p.precoDigital)}</td>
      <td class="num">
        <span style="font-size:11px;font-weight:600;color:${custoAlert ? '#ef4444' : 'var(--sub)'}${custoAlert ? ';background:rgba(239,68,68,.08);padding:2px 7px;border-radius:6px' : ''}">
          ${custoAlert ? 'R$ 0,00' : _BRL_PROD(p.custo)}
        </span>
      </td>
      <td class="num">
        <span style="font-size:12px;font-weight:600;color:${estColor};background:${estBg};padding:2px 7px;border-radius:6px">${p.qtdEstoque.toLocaleString('pt-BR')}</span>
      </td>
      <td style="text-align:center">
        <span class="badge ${p.ativo ? 'badge-green' : 'badge-gray'}" style="font-size:10px">${p.ativo ? 'Ativo' : 'Inativo'}</span>
      </td>
    </tr>`
  }).join('')

  _dashPgRender('prod-pg', _prodPage, filtered.length, '_prodGoPage')
}
