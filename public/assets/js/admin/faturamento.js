// ── Admin Faturamento — NFs do FISFL.CSV ──
// Dependências: fisfl-data.js (NF_DATA), shared/pagination.js

var _fatAdmPage   = 1
var _fatAdmPer    = 25
var _fatAdmFiltro = 'all'   // all | vendas | transf | compra

function _fatAdmBRL(v) {
  return 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
function _fatAdmDate(s) {
  if (!s) return '—'
  var p = s.split('-')
  return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s
}
function _fatAdmNome(d) {
  if (!d) return '—'
  var m = d.match(/^\d+\s{2,}(.+)$/)
  return m ? m[1] : d
}
function _fatAdmSit(s) {
  var map = { 'N': { label: 'Normal',   color: '#166534', bg: 'rgba(45,191,126,.12)' },
              'E': { label: 'Emitida',  color: '#1e40af', bg: 'rgba(59,130,246,.12)' },
              'C': { label: 'Cancelada',color: '#991b1b', bg: 'rgba(239,68,68,.12)'  },
              'D': { label: 'Denegada', color: '#92400e', bg: 'rgba(245,158,11,.12)' } }
  var v = map[s] || { label: s || '—', color: 'var(--sub)', bg: 'rgba(0,0,0,.06)' }
  return '<span style="font-size:11px;font-weight:600;padding:2px 7px;border-radius:99px;background:' + v.bg + ';color:' + v.color + '">' + v.label + '</span>'
}

// Vendas = saídas para clientes finais (op S, org 1, destinatário não é própria empresa)
// Transferências = entradas/saídas para o próprio grupo LFSP (cod começa com 11 ou nome contém LFSP)
// Compra = entradas de terceiros (op E, org 1 ou 2, destinatário não é própria empresa)
function _fatAdmTipo(r) {
  var dest = r.d || ''
  var isGrupo = /^\d*11\d*\s|LFSP|CALCADOS E ACESSORIOS/i.test(dest)
  if (isGrupo) return 'transf'
  if (r.op === 'S') return 'vendas'
  if (r.op === 'E') return 'compra'
  return 'compra'
}

function _fatAdmGetData() {
  if (typeof NF_DATA === 'undefined' || !Array.isArray(NF_DATA)) return []
  if (_fatAdmFiltro === 'all') return NF_DATA
  return NF_DATA.filter(function(r) { return _fatAdmTipo(r) === _fatAdmFiltro })
}

function fatFiltro(tipo) {
  _fatAdmFiltro = tipo
  _fatAdmPage   = 1
  renderFaturamento()

  var btns = ['fat-f-all','fat-f-vendas','fat-f-transf','fat-f-compra']
  var map  = { 'all':'fat-f-all', 'vendas':'fat-f-vendas', 'transf':'fat-f-transf', 'compra':'fat-f-compra' }
  btns.forEach(function(id) {
    var el = document.getElementById(id)
    if (!el) return
    if (id === map[tipo]) {
      el.style.background = 'var(--navy)'; el.style.color = '#fff'
    } else {
      el.style.background = 'var(--white)'; el.style.color = 'var(--text)'
    }
  })
}

function fatPage(dir) {
  var data  = _fatAdmGetData()
  var pages = Math.max(1, Math.ceil(data.length / _fatAdmPer))
  _fatAdmPage = Math.max(1, Math.min(pages, _fatAdmPage + dir))
  renderFaturamento(true)
}

function renderFaturamento(keepPage) {
  if (!keepPage) _fatAdmPage = 1

  var body    = document.getElementById('fat-registros-body')
  var pagInfo = document.getElementById('fat-pag-info')
  var count   = document.getElementById('fat-registros-count')

  if (typeof NF_DATA === 'undefined' || !Array.isArray(NF_DATA)) {
    if (body) body.innerHTML = '<tr><td colspan="11" style="padding:2rem;text-align:center;color:var(--red)">Dados não carregados — verifique fisfl-data.js.</td></tr>'
    return
  }

  // ── KPI cards de modalidade ──
  var vendas = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'vendas' })
  var transf = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'transf' })
  var compra = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'compra' })

  var sumVenda = vendas.reduce(function(s, r) { return s + (r.vl || 0) }, 0)
  var sumTransf= transf.reduce(function(s, r) { return s + (r.vl || 0) }, 0)
  var sumCompra= compra.reduce(function(s, r) { return s + (r.vl || 0) }, 0)

  function setKpi(id, val) { var el = document.getElementById(id); if (el) el.textContent = val }
  setKpi('fat-vendas-valor', _fatAdmBRL(sumVenda))
  setKpi('fat-vendas-notas', vendas.length.toLocaleString('pt-BR') + ' notas')
  setKpi('fat-transf-valor', _fatAdmBRL(sumTransf))
  setKpi('fat-transf-notas', transf.length.toLocaleString('pt-BR') + ' notas')
  setKpi('fat-compra-valor', _fatAdmBRL(sumCompra))
  setKpi('fat-compra-notas', compra.length.toLocaleString('pt-BR') + ' notas')

  // ── Tabela filtrada + paginada ──
  var data  = _fatAdmGetData()
  var total = data.length
  var pages = Math.max(1, Math.ceil(total / _fatAdmPer))
  if (_fatAdmPage > pages) _fatAdmPage = pages
  var start = (_fatAdmPage - 1) * _fatAdmPer
  var rows  = data.slice(start, start + _fatAdmPer)

  if (count) count.textContent = total.toLocaleString('pt-BR') + ' registros'

  if (!body) return

  if (rows.length === 0) {
    body.innerHTML = '<tr><td colspan="11" style="padding:2rem;text-align:center;color:var(--sub)">Nenhum registro encontrado.</td></tr>'
  } else {
    var html = ''
    for (var i = 0; i < rows.length; i++) {
      var r    = rows[i]
      var nome = _fatAdmNome(r.d)
      var tipo = _fatAdmTipo(r)
      var badgeStyle = tipo === 'vendas'
        ? 'background:rgba(45,191,126,.12);color:#166534'
        : tipo === 'transf'
          ? 'background:rgba(124,58,237,.10);color:#5b21b6'
          : 'background:rgba(245,158,11,.12);color:#92400e'
      var badgeLabel = tipo === 'vendas' ? 'Venda' : tipo === 'transf' ? 'Transferência' : 'Compra'
      var vlStyle    = r.vl < 0 ? 'color:var(--red);font-weight:600;text-align:right' : 'font-weight:600;text-align:right'

      html +=
        '<tr style="border-bottom:1px solid #f1f3f5">' +
          '<td style="padding:8px 12px">' + r.emp + '</td>' +
          '<td style="padding:8px 12px;font-variant-numeric:tabular-nums">' + r.nf + '</td>' +
          '<td style="padding:8px 12px">' + r.sr + '</td>' +
          '<td style="padding:8px 12px;white-space:normal;min-width:220px;font-size:12px">' + nome + '</td>' +
          '<td style="padding:8px 12px;white-space:nowrap">' + _fatAdmDate(r.dt) + '</td>' +
          '<td style="padding:8px 12px;white-space:nowrap">' + _fatAdmDate(r.dt) + '</td>' +
          '<td style="padding:8px 12px">' + _fatAdmSit(r.sit) + '</td>' +
          '<td style="padding:8px 12px;text-align:right">' + (r.frete > 0 ? _fatAdmBRL(r.frete) : '—') + '</td>' +
          '<td style="padding:8px 12px;font-size:12px">' + (r.transp || '—') + '</td>' +
          '<td style="padding:8px 12px;' + vlStyle + '">' + _fatAdmBRL(r.vl) + '</td>' +
          '<td style="padding:8px 12px;text-align:center">' +
            '<span style="font-size:11px;font-weight:600;padding:2px 7px;border-radius:99px;' + badgeStyle + '">' + badgeLabel + '</span>' +
          '</td>' +
        '</tr>'
    }
    body.innerHTML = html
  }

  if (pagInfo) pagInfo.textContent = 'Pág. ' + _fatAdmPage + ' / ' + pages + ' — ' + total.toLocaleString('pt-BR') + ' registros'
}
