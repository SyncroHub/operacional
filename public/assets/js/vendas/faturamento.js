// ── Faturamento — NFs do FISFL.CSV (versão robusta) ──
// Dependências: fisfl-data.js (NF_DATA), state.js (BRL, fmtDate)

var _fatAdmPage   = 1
var _fatAdmPer    = 25
var _fatAdmFiltro = 'all'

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
  var map = {
    'N': { label:'Normal',    color:'#166534', bg:'rgba(45,191,126,.12)' },
    'E': { label:'Emitida',   color:'#1e40af', bg:'rgba(59,130,246,.12)' },
    'C': { label:'Cancelada', color:'#991b1b', bg:'rgba(239,68,68,.12)'  },
    'D': { label:'Denegada',  color:'#92400e', bg:'rgba(245,158,11,.12)' }
  }
  var v = map[s] || { label: s || '—', color:'var(--sub)', bg:'rgba(0,0,0,.06)' }
  return '<span style="font-size:11px;font-weight:600;padding:2px 7px;border-radius:99px;background:' + v.bg + ';color:' + v.color + '">' + v.label + '</span>'
}
function _fatAdmTipo(r) {
  if ((r.vl || 0) < 0) return 'devolucao'
  var dest = r.d || ''
  if (/^\d*11\d*\s|LFSP|CALCADOS E ACESSORIOS/i.test(dest)) return 'transf'
  if (r.op === 'S') return 'vendas'
  return 'compra'
}
function _fatAdmGetData() {
  if (typeof NF_DATA === 'undefined' || !Array.isArray(NF_DATA)) return []
  var de  = (document.getElementById('fat-de')  || {}).value || ''
  var ate = (document.getElementById('fat-ate') || {}).value || ''
  return NF_DATA.filter(function(r) {
    if (_fatAdmFiltro !== 'all' && _fatAdmTipo(r) !== _fatAdmFiltro) return false
    if (de  && r.dt && r.dt < de)  return false
    if (ate && r.dt && r.dt > ate) return false
    return true
  })
}

function fatFiltro(tipo) {
  _fatAdmFiltro = tipo
  _fatAdmPage   = 1
  renderFaturamento()
  var map = { 'all':'fat-f-all', 'vendas':'fat-f-vendas', 'transf':'fat-f-transf', 'compra':'fat-f-compra', 'devolucao':'fat-f-devolucao' }
  var ids = ['fat-f-all','fat-f-vendas','fat-f-transf','fat-f-compra','fat-f-devolucao']
  ids.forEach(function(id) {
    var el = document.getElementById(id)
    if (!el) return
    if (id === map[tipo]) {
      el.classList.remove('btn-ghost'); el.classList.add('btn-primary')
      el.style.color = ''; el.style.borderColor = ''
    } else {
      el.classList.remove('btn-primary'); el.classList.add('btn-ghost')
      if (id === 'fat-f-devolucao') { el.style.color = 'var(--red)'; el.style.borderColor = 'rgba(239,68,68,.35)' }
      else { el.style.color = ''; el.style.borderColor = '' }
    }
  })
}

function _fatGoPage(n) {
  var data  = _fatAdmGetData()
  var pages = Math.max(1, Math.ceil(data.length / _fatAdmPer))
  _fatAdmPage = Math.max(1, Math.min(pages, n))
  renderFaturamento(true)
}

function renderFaturamento(keepPage) {
  if (!keepPage) _fatAdmPage = 1
  var body    = document.getElementById('fat-registros-body')
  var pagInfo = document.getElementById('fat-pag-info')
  var count   = document.getElementById('fat-registros-count')

  if (typeof NF_DATA === 'undefined' || !Array.isArray(NF_DATA)) {
    if (body) body.innerHTML = '<tr><td colspan="11" style="padding:2rem;text-align:center;color:var(--sub)">Sem dados — verifique se fisfl-data.js está carregado.</td></tr>'
    return
  }

  var vendas    = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'vendas' })
  var transf    = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'transf' })
  var compra    = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'compra' })
  var devolucao = NF_DATA.filter(function(r) { return _fatAdmTipo(r) === 'devolucao' })
  var sumVenda     = vendas.reduce(function(s, r)    { return s + (r.vl || 0) }, 0)
  var sumTransf    = transf.reduce(function(s, r)    { return s + (r.vl || 0) }, 0)
  var sumCompra    = compra.reduce(function(s, r)    { return s + (r.vl || 0) }, 0)
  var sumDevolucao = devolucao.reduce(function(s, r) { return s + Math.abs(r.vl || 0) }, 0)

  function setKpi(id, val) { var e = document.getElementById(id); if (e) e.textContent = val }
  setKpi('fat-vendas-valor',    BRL(sumVenda))
  setKpi('fat-vendas-notas',    vendas.length.toLocaleString('pt-BR') + ' notas')
  setKpi('fat-transf-valor',    BRL(sumTransf))
  setKpi('fat-transf-notas',    transf.length.toLocaleString('pt-BR') + ' notas')
  setKpi('fat-compra-valor',    BRL(sumCompra))
  setKpi('fat-compra-notas',    compra.length.toLocaleString('pt-BR') + ' notas')
  setKpi('fat-devolucao-valor', BRL(sumDevolucao))
  setKpi('fat-devolucao-notas', devolucao.length.toLocaleString('pt-BR') + ' nota' + (devolucao.length !== 1 ? 's' : ''))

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
      var bs   = tipo === 'vendas'     ? 'background:rgba(45,191,126,.12);color:#166534'
               : tipo === 'transf'    ? 'background:rgba(124,58,237,.10);color:#5b21b6'
               : tipo === 'devolucao' ? 'background:rgba(239,68,68,.10);color:#991b1b'
               :                        'background:rgba(245,158,11,.12);color:#92400e'
      var bl   = tipo === 'vendas' ? 'Venda' : tipo === 'transf' ? 'Transferência' : tipo === 'devolucao' ? 'Devolução' : 'Compra'
      var vlS  = r.vl < 0 ? 'color:var(--red);font-weight:700' : 'font-weight:700'
      html +=
        '<tr>' +
          '<td style="font-size:12px;color:var(--sub)">' + r.emp + '</td>' +
          '<td style="font-variant-numeric:tabular-nums">' + r.nf + '</td>' +
          '<td>' + r.sr + '</td>' +
          '<td style="font-size:12px;min-width:200px">' + nome + '</td>' +
          '<td style="white-space:nowrap">' + _fatAdmDate(r.dt) + '</td>' +
          '<td style="white-space:nowrap;color:var(--sub)">' + _fatAdmDate(r.dt) + '</td>' +
          '<td>' + _fatAdmSit(r.sit) + '</td>' +
          '<td class="num" style="font-size:12px">' + (r.frete > 0 ? BRL(r.frete) : '—') + '</td>' +
          '<td style="font-size:12px;color:var(--sub)">' + (r.transp || '—') + '</td>' +
          '<td class="num" style="' + vlS + '">' + BRL(r.vl) + '</td>' +
          '<td style="text-align:center"><span style="font-size:11px;font-weight:600;padding:2px 7px;border-radius:99px;' + bs + '">' + bl + '</span></td>' +
        '</tr>'
    }
    body.innerHTML = html
  }

  var ini = total > 0 ? start + 1 : 0
  var fim = Math.min(start + _fatAdmPer, total)
  if (pagInfo) pagInfo.textContent = total > 0 ? (ini + '–' + fim + ' de ' + total + ' registro' + (total !== 1 ? 's' : '')) : '0 registros'

  var pgBtns = document.getElementById('fat-pag-btns')
  if (!pgBtns) return
  var btnS = function(active) {
    return 'style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid ' +
      (active ? 'var(--navy)' : 'var(--border)') +
      ';background:' + (active ? 'var(--navy)' : 'transparent') +
      ';color:' + (active ? '#fff' : 'var(--sub)') +
      ';font-family:inherit;font-size:12px;font-weight:600;cursor:' + (active ? 'default' : 'pointer') +
      ';transition:all .15s"'
  }
  var navS = function(off) {
    return 'style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid var(--border);background:transparent;color:' +
      (off ? 'rgba(108,117,125,.35)' : 'var(--sub)') +
      ';font-family:inherit;font-size:13px;cursor:' + (off ? 'default' : 'pointer') +
      ';pointer-events:' + (off ? 'none' : 'auto') + '"'
  }
  var pg = '<button ' + navS(_fatAdmPage === 1) + ' onclick="_fatGoPage(' + (_fatAdmPage - 1) + ')">‹</button>'
  var s = Math.max(1, _fatAdmPage - 2), e = Math.min(pages, s + 4); s = Math.max(1, e - 4)
  if (s > 1) pg += '<button ' + btnS(false) + ' onclick="_fatGoPage(1)">1</button>' + (s > 2 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : '')
  for (var j = s; j <= e; j++) pg += '<button ' + btnS(j === _fatAdmPage) + ' onclick="_fatGoPage(' + j + ')">' + j + '</button>'
  if (e < pages) pg += (e < pages - 1 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : '') + '<button ' + btnS(false) + ' onclick="_fatGoPage(' + pages + ')">' + pages + '</button>'
  pg += '<button ' + navS(_fatAdmPage === pages) + ' onclick="_fatGoPage(' + (_fatAdmPage + 1) + ')">›</button>'
  pgBtns.innerHTML = pg
}
