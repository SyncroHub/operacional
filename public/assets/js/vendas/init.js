// ── Vendas Init — Inicialização global ──
// Dependências: todos os módulos anteriores

// ── Toast ──
function toast(msg) {
  const t   = document.getElementById('toast')
  if (!t) return
  const msg_el = document.getElementById('toastMsg')
  if (msg_el) msg_el.textContent = msg
  else t.textContent = msg
  t.classList.add('show')
  setTimeout(() => t.classList.remove('show'), 2800)
}

// ── Notificações (Vendas) ──
const NOTIF_KEY_VENDAS = 'pvd_notifications'

function _notifLoadVendas() { try { return JSON.parse(localStorage.getItem(NOTIF_KEY_VENDAS)||'[]') } catch { return [] } }

function _notifMineVendas() {
  const lojaId  = _sessInit?.lojaId
  const email   = _sessInit?.email || ''
  const all     = _notifLoadVendas()
  return all.filter(n => {
    if (!n.destinatarios || n.destinatarios.length === 0) return true
    return n.destinatarios.some(d =>
      d === 'todos' || d === email || d === 'lojas' || d === `loja_${lojaId}`
    )
  })
}

function openNotifDrawer() {
  const overlay = document.getElementById('notifOverlay')
  const drawer  = document.getElementById('notifDrawer')
  if (overlay) overlay.classList.add('open')
  if (drawer)  drawer.classList.add('open')
  renderNotifDrawerVendas()
}
function closeNotifDrawer() {
  document.getElementById('notifOverlay')?.classList.remove('open')
  document.getElementById('notifDrawer')?.classList.remove('open')
}

function renderNotifDrawerVendas() {
  const mine  = _notifMineVendas()
  const badge = document.getElementById('notifBadge')
  const unread = mine.filter(n => !(n.lidaPor||[]).includes(_sessInit?.email||'')).length
  if (badge) { badge.style.display = unread > 0 ? '' : 'none'; badge.textContent = unread > 0 ? String(unread) : '' }

  const body = document.getElementById('notifDrawerBody')
  if (!body) return
  if (!mine.length) { body.innerHTML = '<div class="notif-empty">Sem notificações.</div>'; return }
  body.innerHTML = mine.slice(0, 20).map(n => {
    const lida = (n.lidaPor||[]).includes(_sessInit?.email||'')
    const dt   = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    return `<div class="notif-item ${lida?'':'unread'}">
      <div class="notif-item-header">
        <span class="notif-item-title">${n.titulo||'Comunicado'}</span>
        <span class="notif-item-time">${dt}</span>
      </div>
      <p class="notif-item-msg">${n.mensagem||''}</p>
    </div>`
  }).join('')
}

// ── Comunicados Loja ──
const ALERTAS_LIDOS_KEY_LOJA = 'pvd_alertas_lidos'

function _altLidosLoad() { try { return new Set(JSON.parse(localStorage.getItem(ALERTAS_LIDOS_KEY_LOJA)||'[]')) } catch { return new Set() } }
function _altLidosSave(s) { localStorage.setItem(ALERTAS_LIDOS_KEY_LOJA, JSON.stringify([...s])) }

function renderComunicadosLoja() {
  comTabLoja('alertas', document.querySelector('.com-tab[data-tab="alertas"]'))
}

function comTabLoja(tab, btn) {
  document.getElementById('com-loja-alertas').style.display      = tab === 'alertas'     ? '' : 'none'
  document.getElementById('com-loja-notificacoes').style.display  = tab === 'notificacoes' ? '' : 'none'
  document.querySelectorAll('.com-tab[data-tab]').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
  if (tab === 'alertas')      renderAltLojaFeed()
  if (tab === 'notificacoes') renderNtfLojaFeed()
}

function renderAltLojaFeed() {
  const mine  = _notifMineVendas().filter(n => n.tipo === 'alerta' || !n.tipo)
  const lidos = _altLidosLoad()

  const naoLidos = mine.filter(n => !lidos.has(n.id)).length
  const hoje     = new Date().toDateString()
  const hojeCount = mine.filter(n => n.criadoEm && new Date(n.criadoEm).toDateString() === hoje).length

  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  setText('com-alt-nao-lidos', naoLidos)
  setText('com-alt-hoje', hojeCount)
  setText('com-alt-semana', mine.length)
  setText('com-alt-total', mine.length)

  const badge = document.getElementById('comLojaNtfBadge')
  if (badge) { badge.style.display = naoLidos > 0 ? '' : 'none'; badge.textContent = naoLidos > 0 ? String(naoLidos) : '' }

  const feed = document.getElementById('com-alt-feed')
  if (!feed) return
  if (!mine.length) { feed.innerHTML = `<p style="color:var(--sub);font-size:13px;text-align:center;padding:2rem 0">Nenhum alerta.</p>`; return }
  feed.innerHTML = mine.slice(0, 30).map(n => {
    const isLido   = lidos.has(n.id)
    const dt       = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    const dotColor = n.tipo==='alerta' ? 'var(--red)' : n.tipo==='aviso' ? 'var(--amber)' : 'var(--navy)'
    return `<div class="notif-item ${isLido?'af-item-read':'af-item-new'}" onclick="marcarAltLojaLido('${n.id}',this)" style="cursor:pointer">
      <div class="notif-item-header">
        <span class="notif-item-title" style="display:flex;align-items:center;gap:6px">
          <span style="width:7px;height:7px;border-radius:50%;background:${dotColor};flex-shrink:0;display:inline-block"></span>
          ${n.titulo||'Alerta'}
        </span>
        <span class="notif-item-time">${dt}</span>
      </div>
      <p class="notif-item-msg">${n.mensagem||''}</p>
    </div>`
  }).join('')
}

function marcarAltLojaLido(id, el) {
  const lidos = _altLidosLoad(); lidos.add(id); _altLidosSave(lidos)
  el?.classList.remove('af-item-new'); el?.classList.add('af-item-read')
}

function marcarTodosAltLidos() {
  const mine = _notifMineVendas()
  const lidos = _altLidosLoad()
  mine.forEach(n => lidos.add(n.id))
  _altLidosSave(lidos)
  renderAltLojaFeed()
  toast('Todos os alertas marcados como lidos.')
}

function renderNtfLojaFeed() {
  const mine = _notifMineVendas().filter(n => n.tipo === 'notificacao' || n.tipo === 'aviso')
  const count = document.getElementById('com-ntf-count')
  if (count) count.textContent = mine.length + ' mensagem' + (mine.length !== 1 ? 'ns' : '')
  const lista = document.getElementById('com-ntf-lista')
  if (!lista) return
  if (!mine.length) { lista.innerHTML = `<p style="color:var(--sub);font-size:13px">Nenhuma notificação.</p>`; return }
  lista.innerHTML = mine.slice(0, 20).map(n => {
    const lida = (n.lidaPor||[]).includes(_sessInit?.email||'')
    const dt   = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    return `<div class="notif-item ${lida?'':'unread'}" style="margin-bottom:.5rem">
      <div class="notif-item-header">
        <span class="notif-item-title">${n.titulo||'Notificação'}</span>
        <span class="notif-item-time">${dt}</span>
      </div>
      <p class="notif-item-msg">${n.mensagem||''}</p>
    </div>`
  }).join('')
}

// ── Consulta de Cotas ──
function renderCotas() {
  const lojaId = String(_lid)
  const dados  = (typeof COTAS_DATA !== 'undefined') ? COTAS_DATA[lojaId] : null

  const show = (id, visible) => { const el = document.getElementById(id); if (el) el.style.display = visible ? '' : 'none' }

  if (!dados) {
    show('cotas-sem-dados', true)
    show('cotas-resumo-grid', false); show('cotas-prog-wrap', false)
    show('cotas-acum-wrap', false);   show('cotas-tabela-wrap', false)
    return
  }
  show('cotas-sem-dados', false)
  show('cotas-resumo-grid', true); show('cotas-prog-wrap', true)
  show('cotas-acum-wrap', true);   show('cotas-tabela-wrap', true)

  const _BRL  = n => n != null ? 'R$ ' + Number(n).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—'
  const _P1   = n => n != null ? Number(n).toLocaleString('pt-BR', {minimumFractionDigits:1, maximumFractionDigits:1}) : '—'
  const _P2   = n => n != null ? Number(n).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—'
  const pSign = n => n == null ? '—' : (n >= 0 ? '+' : '') + _P1(n) + '%'

  const a = dados.acumulado

  const periodoEl = document.getElementById('cotas-periodo')
  if (periodoEl) periodoEl.textContent = 'Cota Dinâmica · ' + dados.periodo

  setText('cotas-cota-final',  _BRL(a.cotaPeriodo))
  setText('cotas-crescimento', pSign(a.crescLY))
  setText('cotas-ly',          _BRL(a.vendaLYPeriodo))
  const ating = a.atingVsCota
  setText('cotas-ating', ating != null && ating > 0 ? _P1(ating) + '%' : '—')

  const vendaReal = a.vendaRealPeriodo || 0
  const cotaFinal = a.cotaPeriodo || 0
  const pctProg   = cotaFinal > 0 ? Math.min((vendaReal / cotaFinal) * 100, 100) : 0
  const barEl = document.getElementById('cotas-prog-bar')
  if (barEl) {
    const c = pctProg >= 100 ? '#2dbf7e' : pctProg >= 80 ? '#1a3068' : pctProg >= 60 ? '#f59e0b' : '#dc3545'
    barEl.style.width = pctProg + '%'; barEl.style.background = c
  }
  setText('cotas-prog-label', _P1(pctProg) + '%')
  setText('cotas-prog-real',  'Realizado: ' + _BRL(vendaReal))
  setText('cotas-prog-meta',  'Meta: '      + _BRL(cotaFinal))

  const acumPeriodoEl = document.getElementById('cotas-acum-periodo')
  if (acumPeriodoEl) acumPeriodoEl.textContent = a.dataInicial + ' a ' + a.dataFinal

  setText('acum-cota-periodo', _BRL(a.cotaPeriodo))
  setText('acum-venda-real',   _BRL(vendaReal))
  setText('acum-venda-ly',     _BRL(a.vendaLYPeriodo))

  const crescLYEl = document.getElementById('acum-cresc-ly')
  if (crescLYEl) { crescLYEl.textContent = pSign(a.crescLY); crescLYEl.style.color = a.crescLY==null?'var(--sub)':a.crescLY>=0?'#166534':'#842029' }

  const atingEl = document.getElementById('acum-ating-cota')
  if (atingEl) {
    atingEl.textContent = ating != null && ating > 0 ? _P1(ating) + '%' : '—'
    atingEl.style.color = ating==null||ating===0?'var(--sub)':ating>=100?'#166534':ating>=80?'#1a3068':ating>=60?'#92400e':'#842029'
  }
  setText('acum-projecao', a.projecaoMes != null && a.projecaoMes > 0 ? _BRL(a.projecaoMes) : '—')

  const gapEl = document.getElementById('acum-gap')
  if (gapEl) {
    const g = a.gapProjecao
    gapEl.textContent = g != null ? _BRL(Math.abs(g)) + (g < 0 ? ' abaixo' : ' acima') : '—'
    gapEl.style.color = g==null?'var(--sub)':g>=0?'#166534':'#842029'
  }
  setText('acum-falta',   a.faltaMeta != null && a.faltaMeta > 0 ? _BRL(a.faltaMeta) : a.faltaMeta === 0 ? '✓ Meta atingida' : '—')
  setText('acum-ritmo',   a.ritmoNecessario != null ? _BRL(a.ritmoNecessario) + '/dia' : 'Sem venda real')
  setText('acum-peso',    a.pesoRestante != null ? _P2(a.pesoRestante * 100) + '%' : '—')
  setText('acum-esforco', a.esforcoMedioRecup != null && a.esforcoMedioRecup > 0 ? _BRL(a.esforcoMedioRecup) : '—')

  const tbody = document.getElementById('cotas-tbody')
  if (!tbody) return
  const hoje = new Date().toISOString().split('T')[0]

  tbody.innerHTML = dados.dias.map(d => {
    const temVenda = d.vendaReal > 0
    const bateu    = temVenda && d.vendaReal >= d.cotaDia
    const nBateu   = temVenda && d.vendaReal < d.cotaDia
    const passado  = d.dataIso < hoje
    const isHoje   = d.dataIso === hoje
    const bgRow    = bateu ? 'rgba(45,191,126,.07)' : nBateu ? 'rgba(220,53,69,.05)' : passado ? 'rgba(108,117,125,.04)' : ''

    const td = (content, align='left', extra='') =>
      `<td style="padding:8px 10px;border-bottom:1px solid var(--border);text-align:${align};${extra}">${content}</td>`

    const atingBadge = v => {
      if (v == null || v === 0) return '<span style="font-size:12px;color:var(--sub)">—</span>'
      const col = v >= 100 ? '#166534' : v >= 80 ? '#1a3068' : '#92400e'
      const bg  = v >= 100 ? 'rgba(45,191,126,.12)' : v >= 80 ? 'rgba(26,48,104,.08)' : 'rgba(245,158,11,.12)'
      return `<span style="display:inline-flex;padding:2px 6px;border-radius:99px;font-size:11px;font-weight:600;background:${bg};color:${col}">${_P1(v)}%</span>`
    }

    const dataLabel = isHoje
      ? `<strong style="color:var(--navy)">${d.data}</strong> <span style="font-size:9px;font-weight:700;background:var(--navy);color:#fff;border-radius:3px;padding:1px 4px;vertical-align:middle">HOJE</span>`
      : `<span style="color:var(--sub)">${d.data}</span>`

    return `<tr style="background:${bgRow}">
      ${td(dataLabel)}
      ${td(`<span style="font-weight:600;color:var(--text)">${d.dia}</span>`)}
      ${td(`<span style="color:var(--sub)">${d.ocorrencia}ª</span>`)}
      ${td(`<span style="font-size:11px;font-weight:600;color:var(--navy);background:rgba(26,48,104,.07);border-radius:4px;padding:2px 6px">${d.chave || '—'}</span>`)}
      ${td(`<span style="color:var(--sub);font-size:11px">${(d.pesoDia * 100).toFixed(2)}%</span>`, 'right')}
      ${td(`<span style="color:var(--sub)">${_BRL(d.cotaDia)}</span>`, 'right')}
      ${td(temVenda ? `<strong>${_BRL(d.vendaReal)}</strong>` : '<span style="color:var(--sub)">—</span>', 'right')}
      ${td(atingBadge(d.atingDia), 'right')}
      ${td(`<span style="color:var(--sub)">${d.vendaLY > 0 ? _BRL(d.vendaLY) : '—'}</span>`, 'right')}
    </tr>`
  }).join('')
}

// ── PIN / Segurança ──
const _PIN_PREFIX = 'pvd_pin_'
function _pinKey(nome) { return _PIN_PREFIX + btoa(nome) }

function renderSeguranca() {
  const nome = sessionStorage.getItem('pvd_loja') || localStorage.getItem('pvd_loja') || ''
  setVal('sec-loja', nome)
  setVal('sec-pin-novo', '')
  setVal('sec-pin-conf', '')
  const temPin = !!localStorage.getItem(_pinKey(nome))
  setText('sec-status', nome ? (temPin ? 'PIN ativo' : 'Sem PIN definido') : '')
}

function salvarPin() {
  const nome = sessionStorage.getItem('pvd_loja') || localStorage.getItem('pvd_loja') || ''
  if (!nome) { toast('Sessão sem loja ativa'); return }
  const novo = getVal('sec-pin-novo').trim()
  const conf = getVal('sec-pin-conf').trim()
  if (!novo)         { toast('Digite o novo PIN'); return }
  if (novo !== conf) { toast('PINs não coincidem'); return }
  localStorage.setItem(_pinKey(nome), novo)
  renderSeguranca()
  toast('PIN definido com sucesso!')
}

function removerPin() {
  const nome = sessionStorage.getItem('pvd_loja') || localStorage.getItem('pvd_loja') || ''
  if (!nome) return
  localStorage.removeItem(_pinKey(nome))
  renderSeguranca()
  toast('PIN removido. Próximo acesso sem PIN.')
}

// ── Inicialização ──
;(function init() {
  const sess = _sessInit
  if (!sess || (sess.tipo !== 'loja' && sess.tipo !== 'pdv')) { window.location.href = 'login.html'; return }

  // Preenche dados da empresa se ainda não carregados
  if (!S.cfg.codEmp) {
    const emp = EMPRESAS.find(e => e.codEmp === sess.lojaId)
    if (emp) {
      S.cfg = Object.assign(S.cfg, {
        codEmp: emp.codEmp, nome: emp.nome, razaoSocial: emp.razaoSocial,
        cnpj: emp.cnpj, status: emp.status, email: emp.email, telefone: emp.telefone,
        cep: emp.cep, logradouro: emp.logradouro, numero: emp.numero,
        complemento: emp.complemento, bairro: emp.bairro, cidade: emp.cidade, uf: emp.uf,
      })
      save(KEYS.cfg, S.cfg)
      sessionStorage.setItem('pvd_loja', emp.nome)
      localStorage.setItem('pvd_loja',   emp.nome)
    }
  }

  // Migra placeholder antigo
  const vendSalvos = S.vendedores
  const ehPlaceholder = vendSalvos.length === 1 && vendSalvos[0].nome === 'Vendedor 1'
  if (ehPlaceholder) {
    S.vendedores = [...DEFAULT_VENDEDORES]
    save(KEYS.vendedores, S.vendedores)
  }

  updateStoreUI()
  _setupModulosLoja()

  // Event listeners
  const btnH    = document.getElementById('btnHamburger')
  const overlay = document.getElementById('overlay')
  if (btnH)    btnH.addEventListener('click', () => document.getElementById('sidebar').classList.contains('open') ? closeSidebar() : openSidebar())
  if (overlay) overlay.addEventListener('click', closeSidebar)

  goto('resumo')
  renderNotifDrawerVendas()
  if (typeof renderFaturamento === 'function') renderFaturamento()
})()
