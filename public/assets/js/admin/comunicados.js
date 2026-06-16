// ── Admin Comunicados, Regras e Notificações ──
// Dependências: state.js, auth.js

const NOTIF_KEY         = 'pvd_notifications'
const ALERTAS_LIDOS_KEY = 'pvd_alertas_lidos'
const RULES_KEY         = 'pvd_notif_rules'
const RLOG_KEY          = 'pvd_rules_log'

// ── Notificações ──
function _notifLoad() { try { return JSON.parse(localStorage.getItem(NOTIF_KEY)||'[]') } catch { return [] } }
function _notifSave(l) { localStorage.setItem(NOTIF_KEY, JSON.stringify(l)) }

function _notifMine(email, tipo, lojaId, lojasIds) {
  const all = _notifLoad()
  if (tipo === 'super_admin' || TIPOS_GESTAO_TOTAL.has(tipo)) return all
  return all.filter(n => {
    if (!n.destinatarios || n.destinatarios.length === 0) return true
    return n.destinatarios.some(d => {
      if (d === 'todos') return true
      if (d === email)   return true
      if (d === 'lojas' && tipo === 'loja') return true
      if (d === 'gestao' && TIPOS_GESTAO.has(tipo)) return true
      if (d === `loja_${lojaId}`) return true
      return false
    })
  })
}

// ── Alertas lidos ──
function _alertasLidosLoad() { try { return new Set(JSON.parse(localStorage.getItem(ALERTAS_LIDOS_KEY) || '[]')) } catch { return new Set() } }
function _alertasLidosSave(s) { localStorage.setItem(ALERTAS_LIDOS_KEY, JSON.stringify([...s])) }

// ── Regras ──
function _rulesLoad() { try { return JSON.parse(localStorage.getItem(RULES_KEY) || '[]') } catch { return [] } }
function _rulesSave(l) { localStorage.setItem(RULES_KEY, JSON.stringify(l)) }
function _rlogLoad()  { try { return JSON.parse(localStorage.getItem(RLOG_KEY) || '[]') } catch { return [] } }
function _rlogSave(l) { localStorage.setItem(RLOG_KEY, JSON.stringify(l)) }

// ── Notification Drawer ──
function openNotifDrawer() {
  const overlay = document.getElementById('notifOverlay')
  const drawer  = document.getElementById('notifDrawer')
  if (overlay) overlay.classList.add('open')
  if (drawer)  drawer.classList.add('open')
  renderNotifDrawer()
}
function closeNotifDrawer() {
  document.getElementById('notifOverlay')?.classList.remove('open')
  document.getElementById('notifDrawer')?.classList.remove('open')
}

function renderNotifDrawer() {
  const drawerBody = document.getElementById('notifDrawerBody')
  if (!drawerBody) return
  const mine  = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds||[])
  const badge = document.getElementById('notifBadge')
  const unread = mine.filter(n => !(n.lidaPor||[]).includes(currentUser.email)).length
  if (badge) {
    badge.style.display = unread > 0 ? '' : 'none'
    badge.textContent   = unread > 0 ? String(unread) : ''
  }
  if (!mine.length) {
    drawerBody.innerHTML = `<div class="notif-empty">Sem notificações.</div>`
    return
  }
  drawerBody.innerHTML = mine.slice(0, 20).map(n => {
    const lida = (n.lidaPor||[]).includes(currentUser.email)
    const dt   = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    return `<div class="notif-item ${lida?'':'unread'}" onclick="marcarNotifLida('${n.id}', this)">
      <div class="notif-item-header">
        <span class="notif-item-title">${n.titulo||'Comunicado'}</span>
        <span class="notif-item-time">${dt}</span>
      </div>
      <p class="notif-item-msg">${n.mensagem||''}</p>
      <div class="notif-item-meta">
        <span class="notif-item-from">De: ${n.remetente||'Sistema'}</span>
      </div>
    </div>`
  }).join('')
}

function marcarNotifLida(id, el) {
  const all = _notifLoad()
  const n = all.find(x => x.id === id)
  if (n) {
    if (!n.lidaPor) n.lidaPor = []
    if (!n.lidaPor.includes(currentUser.email)) n.lidaPor.push(currentUser.email)
    _notifSave(all)
    el?.classList.remove('unread')
    renderNotifDrawer()
  }
}

// ── Comunicados (página) ──
function comTab(tab, btn) {
  ['alertas','notificacoes','regras'].forEach(t => {
    const el = document.getElementById('com-pane-' + t)
    if (el) el.style.display = t === tab ? '' : 'none'
  })
  document.querySelectorAll('.com-tab[data-tab]').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
  if (tab === 'alertas')     renderComAlertas()
  if (tab === 'notificacoes') renderComNotificacoes()
}

function renderComunicados() {
  comTab('alertas', document.querySelector('.com-tab[data-tab="alertas"]'))
}

function renderComAlertas() {
  const mine   = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds||[])
  const lidos  = _alertasLidosLoad()
  const alertas = mine.filter(n => n.tipo === 'alerta' || !n.tipo)

  const naoLidos = alertas.filter(n => !lidos.has(n.id)).length
  const hoje     = new Date().toDateString()
  const hojeCount = alertas.filter(n => n.criadoEm && new Date(n.criadoEm).toDateString() === hoje).length

  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  setText('af-count-nao-lidos', naoLidos)
  setText('af-count-hoje', hojeCount)
  setText('af-count-semana', alertas.length)
  setText('af-count-total', alertas.length)

  const feed = document.getElementById('af-feed')
  if (!feed) return
  if (!alertas.length) {
    feed.innerHTML = `<p style="color:var(--sub);font-size:13px;text-align:center;padding:2rem 0">Nenhum alerta.</p>`
    return
  }
  feed.innerHTML = alertas.slice(0, 30).map(n => {
    const isLido = lidos.has(n.id)
    const dt     = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    const cor    = n.tipo==='alerta'?'var(--red)':n.tipo==='aviso'?'var(--amber)':'var(--navy)'
    return `<div class="log-item ${isLido?'af-item-read':'af-item-new'}" onclick="marcarAlertaLido('${n.id}',this)" style="cursor:pointer">
      <div class="log-dot" style="background:${cor}"></div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;margin-bottom:3px">
          <span style="font-size:13px;font-weight:600;color:var(--text)">${n.titulo||'Alerta'}</span>
          <span style="font-size:11px;color:var(--sub)">${dt}</span>
        </div>
        <p style="font-size:12px;color:var(--sub);line-height:1.5">${n.mensagem||''}</p>
      </div>
    </div>`
  }).join('')
}

function marcarAlertaLido(id, el) {
  const lidos = _alertasLidosLoad()
  lidos.add(id)
  _alertasLidosSave(lidos)
  el?.classList.remove('af-item-new')
  el?.classList.add('af-item-read')
}

function marcarTodosAlertasLidos() {
  const mine  = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds||[])
  const lidos = _alertasLidosLoad()
  mine.forEach(n => lidos.add(n.id))
  _alertasLidosSave(lidos)
  renderComAlertas()
  toast('Todos os alertas marcados como lidos.')
}

function renderComNotificacoes() {
  const mine = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds||[])
  const ntfs = mine.filter(n => n.tipo === 'notificacao' || n.tipo === 'aviso')

  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  setText('nd-total', ntfs.length)
  const hoje = new Date().toDateString()
  setText('nd-hoje', ntfs.filter(n => n.criadoEm && new Date(n.criadoEm).toDateString() === hoje).length)
  const lojas = new Set(ntfs.map(n => n.lojaId).filter(Boolean))
  setText('nd-lojas', lojas.size || ntfs.length)
  const pend = ntfs.filter(n => !(n.lidaPor||[]).includes(currentUser.email)).length
  setText('nd-pendentes', pend)

  const feed = document.getElementById('nd-feed')
  if (!feed) return
  if (!ntfs.length) {
    feed.innerHTML = `<p style="color:var(--sub);font-size:13px;text-align:center;padding:2rem 0">Nenhuma notificação.</p>`
    return
  }
  feed.innerHTML = ntfs.slice(0, 20).map(n => {
    const lida = (n.lidaPor||[]).includes(currentUser.email)
    const dt   = n.criadoEm ? new Date(n.criadoEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : ''
    return `<div class="notif-item ${lida?'':'unread'}">
      <div class="notif-item-header">
        <span class="notif-item-title">${n.titulo||'Notificação'}</span>
        <span class="notif-item-time">${dt}</span>
      </div>
      <p class="notif-item-msg">${n.mensagem||''}</p>
      <div class="notif-item-meta">
        <span class="notif-item-from">De: ${n.remetente||'Sistema'}</span>
      </div>
    </div>`
  }).join('')
}

function notifPageClearAll() {
  const all  = _notifLoad()
  const mine = _notifMine(currentUser.email, currentUser.tipo, currentUser.lojaId, currentUser.lojasIds||[])
  const mineIds = new Set(mine.map(n => n.id))
  _notifSave(all.filter(n => !mineIds.has(n.id)))
  renderComNotificacoes()
  toast('Notificações limpas.')
}

// ══ Motor de Regras v2 ══════════════════════════════════════

const TIPOS_KEY = 'pvd_tipos_regras'
function _tiposCustomLoad() { try { return JSON.parse(localStorage.getItem(TIPOS_KEY) || '[]') } catch { return [] } }
function _tiposCustomSave(l) { localStorage.setItem(TIPOS_KEY, JSON.stringify(l)) }

const _TIPO_META_BUILTIN = {
  meta_loja:         { label: 'Meta de Loja',          cor: '#1a3068', bg: 'rgba(26,48,104,.09)',   cls: 'badge-navy',   builtin: true },
  meta_vendedor:     { label: 'Meta de Vendedor',       cor: '#3730a3', bg: 'rgba(99,91,255,.09)',   cls: 'badge-indigo', builtin: true },
  produto_destaque:  { label: 'Produto em Destaque',    cor: '#145434', bg: 'rgba(45,191,126,.10)',  cls: 'badge-green',  builtin: true },
  atencao_produto:   { label: 'Atenção a Produto',      cor: '#8a2c2c', bg: 'rgba(240,106,106,.09)', cls: 'badge-coral',  builtin: true },
  velocidade_vendas: { label: 'Velocidade de Vendas',   cor: '#78350f', bg: 'rgba(245,158,11,.10)',  cls: 'badge-amber',  builtin: true },
  ticket_medio:      { label: 'Ticket Médio',           cor: '#4338ca', bg: 'rgba(99,91,255,.08)',   cls: 'badge-indigo', builtin: true },
}

function _getTipoMeta() {
  const result = { ..._TIPO_META_BUILTIN }
  _tiposCustomLoad().forEach(t => { result[t.id] = { label: t.label, cor: t.cor, bg: t.bg, cls: t.cls } })
  return result
}

const _PRIO_META = {
  normal:  { label: 'Normal',   cls: 'badge-gray'   },
  alta:    { label: 'Alta',     cls: 'badge-amber'  },
  critica: { label: 'Crítica',  cls: 'badge-coral'  },
}

const _ESCOPO_META = {
  todas:             'Todas as lojas',
  lojas_especificas: 'Lojas específicas',
  compras:           'Compras',
  financeiro:        'Financeiro',
  tesouraria:        'Tesouraria',
  administrativo:    'Administrativo',
}

function _regraIcone(tipo) {
  const icons = {
    meta_loja:         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    meta_vendedor:     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    produto_destaque:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    atencao_produto:   `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    velocidade_vendas: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    ticket_medio:      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  }
  return icons[tipo] || icons.meta_loja
}

function _regraResumo(r) {
  const cond = { abaixo: 'abaixo de', acima: 'acima de', entre: 'entre' }[r.condicao] || 'abaixo de'
  const isTicket = r.tipo === 'ticket_medio'
  const unidade  = isTicket ? 'R$' : '%'
  const faixa    = r.condicao === 'entre'
    ? `${unidade} ${r.limiar} e ${unidade} ${r.limiarMax}`
    : `${unidade} ${r.limiar}`
  switch (r.tipo) {
    case 'meta_loja':         return `Loja ${cond} ${faixa} da meta mensal`
    case 'meta_vendedor':     return `Vendedor ${cond} ${faixa} da meta individual`
    case 'produto_destaque':  return `"${r.produto||'Produto'}" representa ${cond} ${faixa} das vendas`
    case 'atencao_produto':   return `"${r.produto||'Produto'}" com volume ${cond} ${faixa} do esperado`
    case 'velocidade_vendas': return `Ritmo de vendas ${cond} ${faixa} do esperado no período`
    case 'ticket_medio':      return `Ticket médio ${cond} ${faixa}`
    default: return r.descricao || ''
  }
}

function renderRegrasPage() {
  const regras = _rulesLoad()
  const rlog   = _rlogLoad()

  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }

  const badgesEl = document.getElementById('regras-tipos-badges')
  if (badgesEl) {
    badgesEl.innerHTML = Object.values(_getTipoMeta()).map(t => `<span class="badge ${t.cls}">${t.label}</span>`).join('')
  }
  const hoje = new Date().toDateString()
  setText('rs-total',     regras.length)
  setText('rs-ativas',    regras.filter(r => r.ativo).length)
  setText('rs-hoje',      rlog.filter(l => new Date(l.ts).toDateString() === hoje).length)
  setText('rs-historico', rlog.length)

  // ── Lista de regras ──────────────────────────────────────
  const listaEl = document.getElementById('regras-lista')
  if (listaEl) {
    if (!regras.length) {
      listaEl.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem 2rem;text-align:center;gap:14px;background:var(--white);border:1.5px dashed var(--border);border-radius:12px">
          <div style="width:48px;height:48px;border-radius:12px;background:var(--neutral-100);display:flex;align-items:center;justify-content:center;color:var(--sub)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </div>
          <div>
            <p style="font-size:14px;font-weight:600;color:var(--text)">Nenhuma regra configurada</p>
            <p style="font-size:13px;color:var(--sub);margin-top:4px;max-width:320px">Clique em "Nova Regra" para criar sua primeira condição comercial automática.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="abrirModalRegra()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Criar primeira regra
          </button>
        </div>`
    } else {
      listaEl.innerHTML = regras.map(r => {
        const t      = _getTipoMeta()[r.tipo] || _TIPO_META_BUILTIN.meta_loja
        const prio   = _PRIO_META[r.prioridade] || _PRIO_META.normal
        const disps  = rlog.filter(l => l.rId === r.id).length
        const resumo = _regraResumo(r)
        const isProd = r.tipo === 'produto_destaque' || r.tipo === 'atencao_produto'

        return `
        <div class="regra-card${!r.ativo ? ' regra-card--inativa' : ''}">
          <div class="regra-card-head">
            <div class="regra-icon" style="background:${t.bg};color:${t.cor}">${_regraIcone(r.tipo)}</div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:4px">
                <span class="badge ${t.cls}" style="font-size:10px">${t.label}</span>
                <span class="badge ${prio.cls}" style="font-size:10px">${prio.label}</span>
                ${!r.ativo ? '<span class="badge badge-gray" style="font-size:10px">Inativa</span>' : ''}
              </div>
              <div style="font-size:14px;font-weight:600;color:var(--text);line-height:1.3">${r.nome || 'Regra sem nome'}</div>
              <div style="font-size:12px;color:var(--sub);margin-top:2px;line-height:1.45">${resumo}</div>
            </div>
            <label class="regra-toggle">
              <input type="checkbox" ${r.ativo ? 'checked' : ''} onchange="toggleRegra('${r.id}',this.checked)">
              <span class="regra-toggle-track"></span>
            </label>
          </div>
          <div class="regra-card-body">
            <span style="font-size:11px;color:var(--sub)">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:-1px"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
              ${r.escopo === 'lojas_especificas' && r.lojasFiltro ? r.lojasFiltro : (_ESCOPO_META[r.escopo] || 'Todas as lojas')}
            </span>
            ${isProd && r.produto ? `<span style="font-size:11px;color:var(--sub)">📦 ${r.produto}</span>` : ''}
            <span style="font-size:11px;color:var(--sub)">
              ${r.notificar
                ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:-1px"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> Notificação ativa'
                : '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:-1px;opacity:.4"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> <span style="opacity:.5">Sem notificação</span>'}
            </span>
          </div>
          <div class="regra-card-foot">
            <span style="font-size:12px;color:var(--sub)">
              <strong style="color:var(--text);font-variant-numeric:tabular-nums">${disps}</strong> disparo${disps !== 1 ? 's' : ''}
            </span>
            <div style="display:flex;gap:5px">
              <button class="btn btn-ghost btn-xs" onclick="abrirModalRegra('${r.id}')">Editar</button>
              <button class="btn btn-danger btn-xs" onclick="removerRegra('${r.id}')">Remover</button>
            </div>
          </div>
        </div>`
      }).join('')
    }
  }

  // ── Log de disparos ──────────────────────────────────────
  const logEl = document.getElementById('regras-log')
  if (logEl) {
    if (!rlog.length) {
      logEl.innerHTML = `<p style="font-size:12px;color:var(--sub);text-align:center;padding:2rem 0">Sem disparos registrados.</p>`
    } else {
      logEl.innerHTML = [...rlog].reverse().slice(0, 80).map(l => {
        const t = _getTipoMeta()[l.tipo] || _TIPO_META_BUILTIN.meta_loja
        return `
        <div class="log-item">
          <div class="log-dot" style="background:${t.cor};margin-top:5px"></div>
          <div style="flex:1;min-width:0">
            <div style="font-size:12px;font-weight:600;color:var(--text);line-height:1.3">${l.nome || 'Regra'}</div>
            <div style="font-size:11px;color:var(--sub);margin-top:1px">${l.contexto || l.loja || ''}</div>
            <div style="font-size:10px;color:var(--neutral-400);margin-top:1px">${l.ts ? new Date(l.ts).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''}</div>
          </div>
        </div>`
      }).join('')
    }
  }
}

function toggleRegra(id, ativo) {
  const regras = _rulesLoad()
  const r = regras.find(x => x.id === id)
  if (r) { r.ativo = ativo; _rulesSave(regras) }
  renderRegrasPage()
  toast(ativo ? 'Regra ativada.' : 'Regra desativada.')
}

function removerRegra(id) {
  if (!confirm('Remover esta regra?')) return
  _rulesSave(_rulesLoad().filter(r => r.id !== id))
  renderRegrasPage()
  toast('Regra removida.')
}

function limparLogRegras() {
  if (!confirm('Limpar todo o log de disparos?')) return
  _rlogSave([])
  renderRegrasPage()
  toast('Log limpo.')
}

// ── Avaliação de regras ─────────────────────────────────────

function _testaCond(val, r) {
  if (r.condicao === 'abaixo') return val < (r.limiar ?? 80)
  if (r.condicao === 'acima')  return val > (r.limiar ?? 100)
  if (r.condicao === 'entre')  return val >= (r.limiar ?? 0) && val <= (r.limiarMax ?? 100)
  return false
}

function _criarNotifRegra(r, mensagem, now) {
  const all = _notifLoad()
  all.push({
    id: Date.now().toString() + Math.random(),
    tipo: r.prioridade === 'critica' ? 'alerta' : 'aviso',
    titulo: r.nome,
    mensagem,
    criadoEm: now,
    remetente: 'Motor de Regras',
    destinatarios: ['todos'],
  })
  _notifSave(all)
}

function _lojasFiltradas(r, LV) {
  if (r.escopo !== 'lojas_especificas' || !r.lojasFiltro) return LV
  const nomes = r.lojasFiltro.split(',').map(s => s.trim().toLowerCase())
  return LV.filter(l => nomes.some(n => l.nome.toLowerCase().includes(n)))
}

function avaliarRegras() {
  const regras  = _rulesLoad().filter(r => r.ativo)
  const LV      = getLojasVisiveis()
  const rlog    = _rlogLoad()
  const now     = new Date().toISOString()
  const diasMes = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()
  const diaAtual= new Date().getDate()
  let disparos  = 0

  function registrar(r, loja, contexto) {
    rlog.push({ id: Date.now() + Math.random(), rId: r.id, tipo: r.tipo, nome: r.nome, loja, contexto, ts: now })
    if (r.notificar) _criarNotifRegra(r, contexto, now)
    disparos++
  }

  regras.forEach(r => {
    const lojas = _lojasFiltradas(r, LV)

    switch (r.tipo) {

      // ── Meta de Loja: % realizado vs meta ──────────────────
      case 'meta_loja':
        lojas.forEach(l => {
          const p = pct(l.realizado, l.meta)
          if (_testaCond(p, r))
            registrar(r, l.nome, `${l.nome} com ${R(p,1)}% da meta mensal`)
        })
        break

      // ── Meta de Vendedor: cada vendedor da loja ────────────
      case 'meta_vendedor':
        lojas.forEach(l => {
          ;(l.vendedores || []).forEach(v => {
            const p = pct(v.realizado, v.meta)
            if (_testaCond(p, r))
              registrar(r, l.nome, `${v.nome} (${l.nome}) — ${R(p,1)}% da meta individual`)
          })
          // Fallback: sem lista de vendedores, avalia a loja no geral
          if (!l.vendedores) {
            const p = pct(l.realizado, l.meta)
            if (_testaCond(p, r))
              registrar(r, l.nome, `${l.nome} — ${R(p,1)}% da meta`)
          }
        })
        break

      // ── Produto em Destaque na rede ────────────────────────
      case 'produto_destaque': {
        if (!r.produto) break
        const totalRede = lojas.reduce((s, l) => s + (l.realizado || 0), 0)
        lojas.forEach(l => {
          ;(l.produtos || []).forEach(prod => {
            if (!prod.nome.toLowerCase().includes(r.produto.toLowerCase())) return
            const p = pct(prod.vendas, totalRede)
            if (_testaCond(p, r))
              registrar(r, l.nome, `"${prod.nome}" representa ${R(p,1)}% das vendas da rede (${l.nome})`)
          })
        })
        break
      }

      // ── Atenção a Produto em loja específica ───────────────
      case 'atencao_produto': {
        if (!r.produto) break
        lojas.forEach(l => {
          ;(l.produtos || []).forEach(prod => {
            if (!prod.nome.toLowerCase().includes(r.produto.toLowerCase())) return
            const p = pct(prod.vendas, prod.meta || 1)
            if (_testaCond(p, r))
              registrar(r, l.nome, `"${prod.nome}" em ${l.nome} — ${R(p,1)}% do volume esperado`)
          })
        })
        break
      }

      // ── Velocidade de Vendas (ritmo diário) ────────────────
      case 'velocidade_vendas':
        lojas.forEach(l => {
          const ritmoEsperado = ((l.meta || 0) / diasMes) * diaAtual
          const p = pct(l.realizado, ritmoEsperado)
          if (_testaCond(p, r))
            registrar(r, l.nome, `${l.nome} — ritmo ${R(p,1)}% do esperado (dia ${diaAtual}/${diasMes})`)
        })
        break

      // ── Ticket Médio ───────────────────────────────────────
      case 'ticket_medio':
        lojas.forEach(l => {
          const ticket = l.vendas_qtd ? (l.realizado || 0) / l.vendas_qtd : 0
          if (_testaCond(ticket, r))
            registrar(r, l.nome, `${l.nome} — ticket médio R$ ${R(ticket, 0)}`)
        })
        break
    }
  })

  _rlogSave(rlog.slice(-500))
  renderRegrasPage()
  renderNotifDrawer()
  toast(disparos > 0
    ? `${disparos} disparo${disparos > 1 ? 's' : ''} gerado${disparos > 1 ? 's' : ''}!`
    : 'Avaliação concluída — nenhum disparo.'
  )
}

// ── Modal Nova/Editar Regra ─────────────────────────────────

function abrirModalRegra(id) {
  const regras = _rulesLoad()
  const r = id ? regras.find(x => x.id === id) : null
  const V = (key, def) => r?.[key] ?? def

  const nome       = V('nome', '')
  const desc       = V('descricao', '')
  const tipo       = V('tipo', 'meta_loja')
  const condicao   = V('condicao', 'abaixo')
  const limiar     = V('limiar', 80)
  const limiarMax  = V('limiarMax', 100)
  const escopo     = V('escopo', 'todas')
  const lojasFiltro= V('lojasFiltro', '')
  const produto    = V('produto', '')
  const prioridade = V('prioridade', 'normal')
  const notificar  = V('notificar', true)

  const isProd     = ['produto_destaque', 'atencao_produto'].includes(tipo)
  const isTicket   = tipo === 'ticket_medio'
  const isEntre    = condicao === 'entre'
  const isEspecif  = escopo === 'lojas_especificas'

  const tipoOpts  = Object.entries(_getTipoMeta()).map(([k, v]) =>
    `<option value="${k}" ${tipo === k ? 'selected' : ''}>${v.label}</option>`).join('')

  const escopoOpts = Object.entries(_ESCOPO_META).map(([k, v]) =>
    `<option value="${k}" ${escopo === k ? 'selected' : ''}>${v}</option>`).join('')

  const prioLabels = Object.entries(_PRIO_META).map(([k, v]) => {
    const sel = prioridade === k
    return `<label style="flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:7px 8px;border:1.5px solid ${sel ? 'var(--navy)' : 'var(--border)'};border-radius:8px;cursor:pointer;font-size:12px;font-weight:600;color:${sel ? 'var(--navy)' : 'var(--sub)'};background:${sel ? 'var(--navy-light)' : 'transparent'};transition:all .15s" onclick="selecionarPrioridade('${k}')">
      <input type="radio" name="rr-prio" value="${k}" ${sel ? 'checked' : ''} style="display:none">${v.label}
    </label>`
  }).join('')

  const html = `
    <div class="modal-header">
      <div class="modal-title">${id ? 'Editar Regra' : 'Nova Regra'}</div>
      <button class="btn-close" onclick="fecharModalRegra()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:14px">

      <!-- Tipo -->
      <div class="field" style="margin-bottom:0">
        <label class="flabel">Tipo de Regra</label>
        <select class="input" id="rr-tipo" onchange="onTipoRegraChange()">${tipoOpts}</select>
      </div>

      <!-- Nome -->
      <div class="field" style="margin-bottom:0">
        <label class="flabel">Nome da Regra</label>
        <input class="input" id="rr-nome" value="${nome}" placeholder="Ex: Vendedor próximo de bater meta"/>
      </div>

      <!-- Produto (dinâmico) -->
      <div id="rr-grupo-produto" style="display:${isProd ? 'block' : 'none'}">
        <div class="field" style="margin-bottom:0">
          <label class="flabel">Nome / Código do Produto</label>
          <input class="input" id="rr-produto" value="${produto}" placeholder="Ex: Plano Prime, SKU-4321..."/>
        </div>
      </div>

      <!-- Condição + Limiar -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="field" style="margin-bottom:0">
          <label class="flabel">Condição</label>
          <select class="input" id="rr-cond" onchange="onCondicaoRegraChange()">
            <option value="abaixo" ${condicao === 'abaixo' ? 'selected' : ''}>Abaixo de</option>
            <option value="acima"  ${condicao === 'acima'  ? 'selected' : ''}>Acima de</option>
            <option value="entre"  ${condicao === 'entre'  ? 'selected' : ''}>Entre</option>
          </select>
        </div>
        <div class="field" style="margin-bottom:0">
          <label class="flabel" id="rr-limiar-label">${isTicket ? 'Valor (R$)' : 'Limiar (%)'}</label>
          <input type="number" class="input input-num" id="rr-limiar" value="${limiar}" min="0" step="1"/>
        </div>
      </div>

      <!-- Limiar máximo (entre) -->
      <div id="rr-grupo-limiar-max" style="display:${isEntre ? 'block' : 'none'}">
        <div class="field" style="margin-bottom:0">
          <label class="flabel" id="rr-limiarmax-label">${isTicket ? 'Até (R$)' : 'Até (%)'}</label>
          <input type="number" class="input input-num" id="rr-limiarmax" value="${limiarMax}" min="0" step="1"/>
        </div>
      </div>

      <!-- Escopo -->
      <div class="field" style="margin-bottom:0">
        <label class="flabel">Aplicar em</label>
        <select class="input" id="rr-escopo" onchange="onEscopoRegraChange()">${escopoOpts}</select>
      </div>

      <!-- Lojas específicas (dinâmico) -->
      <div id="rr-grupo-lojas" style="display:${isEspecif ? 'block' : 'none'}">
        <div class="field" style="margin-bottom:0">
          <label class="flabel">Lojas <span style="font-weight:400;text-transform:none;color:var(--neutral-400)">(separadas por vírgula)</span></label>
          <input class="input" id="rr-lojas" value="${lojasFiltro}" placeholder="Ex: Loja A, Loja B, Loja Centro"/>
        </div>
      </div>

      <!-- Prioridade -->
      <div class="field" style="margin-bottom:0">
        <label class="flabel">Prioridade</label>
        <div style="display:flex;gap:8px" id="rr-prio-group">${prioLabels}</div>
      </div>

      <!-- Notificação -->
      <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--neutral-50);border:1px solid var(--border);border-radius:9px;cursor:pointer">
        <input type="checkbox" id="rr-notif" ${notificar ? 'checked' : ''} style="accent-color:var(--navy);width:15px;height:15px;flex-shrink:0">
        <div>
          <div style="font-size:13px;font-weight:500;color:var(--text)">Enviar notificação quando disparar</div>
          <div style="font-size:11px;color:var(--sub);margin-top:1px">Cria um alerta visível no painel para os gestores</div>
        </div>
      </label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost btn-sm" onclick="fecharModalRegra()">Cancelar</button>
      <button class="btn btn-primary btn-sm" onclick="salvarRegra('${id || ''}')">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Salvar Regra
      </button>
    </div>`

  let m = document.getElementById('modal-regra-inline')
  if (!m) {
    m = document.createElement('div')
    m.id = 'modal-regra-inline'
    m.className = 'modal-backdrop'
    m.innerHTML = `<div class="modal" style="max-width:520px">${html}</div>`
    document.body.appendChild(m)
  } else {
    m.querySelector('.modal').innerHTML = html
  }
  m.classList.add('open')
}

// ── Callbacks dinâmicos do formulário ──────────────────────

function onTipoRegraChange() {
  const tipo     = document.getElementById('rr-tipo')?.value
  const isProd   = ['produto_destaque', 'atencao_produto'].includes(tipo)
  const isTicket = tipo === 'ticket_medio'
  const el       = id => document.getElementById(id)
  if (el('rr-grupo-produto'))    el('rr-grupo-produto').style.display    = isProd   ? 'block' : 'none'
  if (el('rr-limiar-label'))     el('rr-limiar-label').textContent        = isTicket ? 'Valor (R$)' : 'Limiar (%)'
  if (el('rr-limiarmax-label'))  el('rr-limiarmax-label').textContent     = isTicket ? 'Até (R$)'   : 'Até (%)'
}

function onCondicaoRegraChange() {
  const cond = document.getElementById('rr-cond')?.value
  const el   = document.getElementById('rr-grupo-limiar-max')
  if (el) el.style.display = cond === 'entre' ? 'block' : 'none'
}

function onEscopoRegraChange() {
  const esc = document.getElementById('rr-escopo')?.value
  const el  = document.getElementById('rr-grupo-lojas')
  if (el) el.style.display = esc === 'lojas_especificas' ? 'block' : 'none'
}

function selecionarPrioridade(prio) {
  const keys = Object.keys(_PRIO_META)
  document.querySelectorAll('#rr-prio-group label').forEach((lbl, i) => {
    const sel = keys[i] === prio
    lbl.style.borderColor = sel ? 'var(--navy)' : 'var(--border)'
    lbl.style.color       = sel ? 'var(--navy)' : 'var(--sub)'
    lbl.style.background  = sel ? 'var(--navy-light)' : 'transparent'
    const radio = lbl.querySelector('input[type=radio]')
    if (radio) radio.checked = sel
  })
}

function fecharModalRegra() {
  document.getElementById('modal-regra-inline')?.classList.remove('open')
}

function salvarRegra(id) {
  const nome       = document.getElementById('rr-nome')?.value.trim()
  const descricao  = document.getElementById('rr-desc')?.value.trim()       || ''
  const tipo       = document.getElementById('rr-tipo')?.value              || 'meta_loja'
  const condicao   = document.getElementById('rr-cond')?.value              || 'abaixo'
  const limiar     = parseFloat(document.getElementById('rr-limiar')?.value) || 0
  const limiarMax  = parseFloat(document.getElementById('rr-limiarmax')?.value) || 100
  const escopo     = document.getElementById('rr-escopo')?.value            || 'todas'
  const lojasFiltro= document.getElementById('rr-lojas')?.value.trim()      || ''
  const produto    = document.getElementById('rr-produto')?.value.trim()    || ''
  const prioridade = document.querySelector('#rr-prio-group input:checked')?.value || 'normal'
  const notificar  = document.getElementById('rr-notif')?.checked !== false

  if (!nome) { toast('Informe o nome da regra.'); return }

  const dados  = { nome, descricao, tipo, condicao, limiar, limiarMax, escopo, lojasFiltro, produto, prioridade, notificar }
  const regras = _rulesLoad()

  if (id) {
    const r = regras.find(x => x.id === id)
    if (r) Object.assign(r, dados)
    toast('Regra atualizada.')
  } else {
    regras.push({ id: Date.now().toString(), ...dados, ativo: true })
    toast('Regra criada!')
  }
  _rulesSave(regras)
  fecharModalRegra()
  renderRegrasPage()
}

// ── Modal Gerenciar Tipos de Regra ──────────────────────────

const _COR_PALETTE = [
  { cor: '#1a3068', bg: 'rgba(26,48,104,.09)',   cls: 'badge-navy',   nome: 'Azul Navy'  },
  { cor: '#3730a3', bg: 'rgba(99,91,255,.09)',   cls: 'badge-indigo', nome: 'Índigo'     },
  { cor: '#145434', bg: 'rgba(45,191,126,.10)',  cls: 'badge-green',  nome: 'Verde'      },
  { cor: '#8a2c2c', bg: 'rgba(240,106,106,.09)', cls: 'badge-coral',  nome: 'Coral'      },
  { cor: '#78350f', bg: 'rgba(245,158,11,.10)',  cls: 'badge-amber',  nome: 'Âmbar'      },
  { cor: '#0c4a6e', bg: 'rgba(14,165,233,.09)',  cls: 'badge-sky',    nome: 'Azul Céu'   },
  { cor: '#667085', bg: 'rgba(75,85,99,.08)',    cls: 'badge-gray',   nome: 'Cinza'      },
]

function abrirModalTipos() {
  _renderModalTipos()
  document.getElementById('modal-tipos-regra')?.classList.add('open')
}

function fecharModalTipos() {
  document.getElementById('modal-tipos-regra')?.classList.remove('open')
}

function _renderModalTipos() {
  const custom = _tiposCustomLoad()
  const todos  = Object.entries(_TIPO_META_BUILTIN).map(([k, v]) => ({ id: k, ...v }))
                  .concat(custom)

  const listaHtml = todos.map(t => `
    <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--border)">
      <span class="badge ${t.cls}" style="min-width:130px;justify-content:center">${t.label}</span>
      <span style="flex:1;font-size:12px;color:var(--sub)">${t.builtin ? 'Padrão do sistema' : 'Personalizado'}</span>
      ${t.builtin ? '' : `<button class="btn btn-danger btn-xs" onclick="removerTipoRegra('${t.id}')">Remover</button>`}
    </div>`).join('')

  const paletteHtml = _COR_PALETTE.map((c, i) => `
    <label style="cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px">
      <input type="radio" name="tipo-cor" value="${i}" ${i === 0 ? 'checked' : ''} style="display:none">
      <div id="tipo-cor-dot-${i}" onclick="selecionarCorTipo(${i})"
           style="width:22px;height:22px;border-radius:50%;background:${c.cor};outline:${i === 0 ? '3px solid var(--navy)' : '3px solid transparent'};outline-offset:2px;transition:outline .15s"
           title="${c.nome}"></div>
      <span style="font-size:9px;color:var(--sub);text-align:center">${c.nome}</span>
    </label>`).join('')

  let m = document.getElementById('modal-tipos-regra')
  if (!m) {
    m = document.createElement('div')
    m.id = 'modal-tipos-regra'
    m.className = 'modal-backdrop'
    document.body.appendChild(m)
  }
  m.innerHTML = `
    <div class="modal" style="max-width:480px">
      <div class="modal-header">
        <div class="modal-title">Gerenciar Tipos de Regra</div>
        <button class="btn-close" onclick="fecharModalTipos()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:16px">
        <div>
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--sub);margin-bottom:8px">Tipos existentes</div>
          ${listaHtml}
        </div>
        <div style="padding:14px;background:var(--neutral-50);border:1px solid var(--border);border-radius:9px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--sub);margin-bottom:10px">Novo Tipo</div>
          <div class="field" style="margin-bottom:10px">
            <label class="flabel">Nome</label>
            <input class="input" id="tipo-nome-input" placeholder="Ex: Inadimplência, Estoque Crítico..."/>
          </div>
          <div class="field" style="margin-bottom:0">
            <label class="flabel">Cor</label>
            <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px">${paletteHtml}</div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost btn-sm" onclick="fecharModalTipos()">Fechar</button>
        <button class="btn btn-primary btn-sm" onclick="salvarTipoRegra()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Adicionar Tipo
        </button>
      </div>
    </div>`
}

function selecionarCorTipo(idx) {
  _COR_PALETTE.forEach((_, i) => {
    const dot = document.getElementById(`tipo-cor-dot-${i}`)
    if (dot) dot.style.outline = i === idx ? '3px solid var(--navy)' : '3px solid transparent'
  })
  const radio = document.querySelector(`input[name="tipo-cor"][value="${idx}"]`)
  if (radio) radio.checked = true
}

function salvarTipoRegra() {
  const nome = document.getElementById('tipo-nome-input')?.value.trim()
  if (!nome) { toast('Informe o nome do tipo.'); return }
  const idxStr = document.querySelector('input[name="tipo-cor"]:checked')?.value ?? '0'
  const cor    = _COR_PALETTE[parseInt(idxStr)] || _COR_PALETTE[0]
  const custom = _tiposCustomLoad()
  custom.push({ id: 'custom_' + Date.now(), label: nome, cor: cor.cor, bg: cor.bg, cls: cor.cls, builtin: false })
  _tiposCustomSave(custom)
  toast('Tipo adicionado!')
  _renderModalTipos()
}

function removerTipoRegra(id) {
  if (!confirm('Remover este tipo de regra?')) return
  _tiposCustomSave(_tiposCustomLoad().filter(t => t.id !== id))
  toast('Tipo removido.')
  _renderModalTipos()
}
