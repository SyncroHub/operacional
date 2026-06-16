// ── Admin Init — Inicialização global e funções auxiliares ──
// Dependências: todos os módulos anteriores

// ── Log de acessos ──
const LOG_KEY = 'adm_log'

function registrarLog(evento) {
  try {
    const log = JSON.parse(localStorage.getItem(LOG_KEY) || '[]')
    log.unshift({
      usuario: currentUser?.nome || '—',
      cargo:   currentUser?.cargo || '—',
      email:   currentUser?.email || '—',
      ts:      new Date().toISOString(),
      evento
    })
    localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 500)))
  } catch {}
}

// ── Log page ──
let _logPage = 1, _logPerPage = 10

function renderLog() {
  const el = document.getElementById('log-tbody')
  if (!el) return
  const log = JSON.parse(localStorage.getItem(LOG_KEY) || '[]')
  const total  = log.length
  const pages  = Math.max(1, Math.ceil(total / _logPerPage))
  if (_logPage > pages) _logPage = pages
  const start  = (_logPage - 1) * _logPerPage
  const slice  = log.slice(start, start + _logPerPage)

  el.innerHTML = slice.length === 0
    ? `<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum registro de acesso.</td></tr>`
    : slice.map(l => `<tr>
        <td style="font-size:13px;font-weight:500">${l.usuario||'—'}</td>
        <td style="font-size:12px;color:var(--sub)">${l.cargo||'—'}</td>
        <td style="font-size:12px;color:var(--sub)">${l.email||'—'}</td>
        <td style="white-space:nowrap;font-size:12px">${l.ts ? new Date(l.ts).toLocaleString('pt-BR') : '—'}</td>
        <td style="font-size:12px">${l.evento||'—'}</td>
      </tr>`).join('')

  const infoEl = document.getElementById('log-page-info')
  const numEl  = document.getElementById('log-page-num')
  const prevEl = document.getElementById('log-btn-prev')
  const nextEl = document.getElementById('log-btn-next')
  if (infoEl) infoEl.textContent = total > 0 ? `${start+1}–${Math.min(start+_logPerPage,total)} de ${total}` : 'Sem registros'
  if (numEl)  numEl.textContent  = `${_logPage} / ${pages}`
  if (prevEl) prevEl.disabled    = _logPage <= 1
  if (nextEl) nextEl.disabled    = _logPage >= pages
}

function logSetPerPage(n) { _logPerPage = n; _logPage = 1; renderLog() }
function logChangePage(d) { _logPage = Math.max(1, _logPage + d); renderLog() }
function limparLog() { localStorage.removeItem(LOG_KEY); renderLog(); toast('Log limpo.') }

// ── Toast ──
function toast(msg) {
  const t = document.getElementById('toast')
  if (!t) return
  t.textContent = msg
  t.classList.add('show')
  setTimeout(() => t.classList.remove('show'), 2800)
}

// ── Gerador de Cotas ──
function renderGeradorCotas() {
  const LV = getLojasVisiveis()
  const gc  = document.getElementById('gc-lojas-count')
  if (gc) gc.textContent = LV.length + ' loja' + (LV.length !== 1 ? 's' : '')

  const countEl = document.getElementById('gc-tbl-count')
  if (countEl) countEl.textContent = LV.length + ' loja' + (LV.length !== 1 ? 's' : '')

  const tbody = document.getElementById('gc-tbody')
  if (!tbody) return
  tbody.innerHTML = LV.map((l, i) => {
    const metaSim = Math.round(l.meta * 1.05)
    const p       = pct(l.realizado, metaSim)
    return `<tr>
      <td style="text-align:center;font-weight:600;color:var(--sub)">${i+1}</td>
      <td style="font-size:13px;font-weight:600">${l.nome}</td>
      <td><span class="badge ${l.ativo?'badge-green':'badge-gray'}" style="font-size:10px">${l.ativo?'Ativa':'Inativa'}</span></td>
      <td class="num">${BRL(metaSim)}</td>
      <td class="num">${BRL(l.realizado)}</td>
      <td class="num"><span class="badge ${progBadge(p)}">${R(p,1)}%</span></td>
    </tr>`
  }).join('')
}

// ── Previsão a Receber ──
function renderPrevReceber() {
  const LV = getLojasVisiveis()
  const mesRef = document.getElementById('pr-mes-ref')?.value || '2026-06'
  const agrup  = document.getElementById('pr-agrup')?.value   || 'loja'

  const setText = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }

  const totalMeta   = LV.reduce((s, l) => s + l.meta, 0)
  const totalReal   = LV.reduce((s, l) => s + l.realizado, 0)
  const totalRestante = Math.max(0, totalMeta - totalReal)
  const ating        = pct(totalReal, totalMeta)

  setText('pr-stat-total',    BRL(totalMeta))
  setText('pr-stat-realizado',BRL(totalReal))
  setText('pr-stat-restante', BRL(totalRestante))
  setText('pr-stat-ating',    R(ating, 1) + '%')

  const tbody = document.getElementById('pr-tbody')
  if (!tbody) return
  tbody.innerHTML = LV.map(l => {
    const p     = pct(l.realizado, l.meta)
    const gap   = l.meta - l.realizado
    const ritmo = l.realizado > 0 ? l.realizado / 13 : 0
    const prev  = ritmo * 17
    const prevT = l.realizado + prev
    const s     = p >= 100 ? 'badge-green' : p >= 80 ? 'badge-amber' : 'badge-red'
    const label = p >= 100 ? 'Atingiu' : p >= 80 ? 'Em Risco' : 'Abaixo'
    return `<tr>
      <td style="font-size:12px;font-weight:600">${l.nome}</td>
      <td class="num">${BRL(l.meta)}</td>
      <td class="num">${BRL(l.realizado)}</td>
      <td class="num"><span class="badge ${s}">${R(p,1)}%</span></td>
      <td class="num">${BRL(ritmo)}</td>
      <td class="num">17</td>
      <td class="num">${BRL(prev)}</td>
      <td class="num">${BRL(prevT)}</td>
      <td class="num" style="color:${gap>0?'var(--red)':'var(--green)'}">${gap>0?'−'+BRL(gap):'+'+BRL(Math.abs(gap))}</td>
      <td><span class="badge ${s}">${label}</span></td>
    </tr>`
  }).join('')
}

function gerarPrevReceber()   { renderPrevReceber(); toast('Previsão gerada.') }
function exportarPrevReceber(){ toast('Exportação em desenvolvimento.') }

// ── Setup visibilidade botão Configurações (sidebar-bottom) ──
;(function _setupNavConfiguracoes() {
  const btn = document.getElementById('nav-btn-configuracoes')
  if (btn && userPages.has('configuracoes')) btn.style.display = ''
})()

;(function _setupNavModulosFinanceiros() {
  const liFat    = document.getElementById('nav-li-faturamento-adm')
  const liFin    = document.getElementById('nav-li-financeiro-adm')
  const liFatPg  = document.getElementById('nav-li-fat-page-adm')
  if (liFat   && userPages.has('faturamento')) liFat.style.display = ''
  if (liFin   && userPages.has('financeiro'))  liFin.style.display = ''
  if (liFatPg && userPages.has('faturamento')) liFatPg.style.display = ''
})()

// ── Config Supervisores ──
const FEAT_DEFS = [
  { key:'notificacoes', label:'Notificações',  desc:'Envio e recebimento de comunicados entre usuários.', color:'rgba(45,191,126,.1)', stroke:'var(--green)', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' },
  { key:'relatorios',   label:'Relatórios',    desc:'Acesso ao módulo de relatórios consolidados.', color:'rgba(26,48,104,.08)', stroke:'var(--navy)', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>' },
  { key:'gerador_cotas',label:'Gerador de Cotas', desc:'Motor de metas e projeção dinâmica de cotas por loja.', color:'rgba(124,58,237,.10)', stroke:'var(--purple)', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>' },
  { key:'faturamento',  label:'Faturamento',   desc:'Módulo de faturamento visível no painel da loja.', color:'rgba(245,158,11,.10)', stroke:'var(--amber)', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
  { key:'financeiro',   label:'Financeiro',    desc:'Módulo financeiro visível no painel da loja.', color:'rgba(16,185,129,.10)', stroke:'#10b981', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>' },
]

const TIPO_DEFS = [
  { tipo:'supervisao_geral',    label:'Supervisão Geral',    badge:'badge-purple', locked:false, featureKeys:['notificacoes','relatorios','gerador_cotas'] },
  { tipo:'supervisao_regional', label:'Supervisão Regional', badge:'badge-amber',  locked:false, featureKeys:['notificacoes','relatorios','gerador_cotas'] },
  { tipo:'loja',                label:'Loja',                badge:'badge-navy',   locked:false, featureKeys:['faturamento','financeiro'] },
]

function toggleFeatureTipo(tipo, feature, checked) {
  const all = carregarTipoFeatures()
  if (!all[tipo]) all[tipo] = {}
  all[tipo][feature] = checked
  salvarTipoFeatures(all)
  const label = FEAT_DEFS.find(f => f.key === feature)?.label || feature
  toast(label + (checked ? ' habilitado para ' : ' desabilitado para ') + TIPO_DEFS.find(t => t.tipo === tipo)?.label + '.')
}

function toggleLojaSup(cb) {
  const email  = cb.dataset.sup
  const supId  = cb.dataset.supId
  const lojaId = parseInt(cb.value)
  const cfg = carregarConfigSup()
  if (!cfg[email]) {
    const u = USUARIOS.find(x => x.email === email)
    cfg[email] = u?.lojasIds ? [...u.lojasIds] : []
  }
  if (cb.checked) {
    if (!cfg[email].includes(lojaId)) cfg[email].push(lojaId)
  } else {
    cfg[email] = cfg[email].filter(id => id !== lojaId)
  }
  salvarConfigSup(cfg)
  // update label style
  const lbl = document.getElementById(`lbl-${supId}-${lojaId}`)
  if (lbl) {
    lbl.style.borderColor = cb.checked ? 'var(--green)' : 'var(--border)'
    lbl.style.background  = cb.checked ? 'rgba(45,191,126,.08)' : 'var(--surface2)'
  }
}

// ── Inicialização (DOMContentLoaded) ──
document.addEventListener('DOMContentLoaded', () => {
  registrarLog('Login')
  goto('dashboard', true)
  renderNotifDrawer()
})
