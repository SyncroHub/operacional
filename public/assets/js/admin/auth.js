// ── Admin Auth — Sessão, login/logout, permissões de tipo ──
// Dependências: state.js

const currentUser = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null')
if (!currentUser)              window.location.href = 'login.html'
if (currentUser?.tipo === 'loja') window.location.href = 'vendas.html'
if (currentUser?.tipo === 'pdv')  window.location.href = 'pdv.html'

document.getElementById('sidebarUserName').textContent = currentUser?.nome || '—'
document.getElementById('sidebarUserRole').textContent = currentUser?.cargo || '—'
document.getElementById('headerBadge').textContent     = currentUser?.cargo || '—'

const isSuperAdmin = currentUser?.tipo === 'super_admin'

// ── Usuários mock ──
function _usrCarregar() {
  try {
    const saved = JSON.parse(localStorage.getItem(USR_KEY_MOCK) || 'null')
    if (!saved) return [...USR_SEED]
    const emails = saved.map(u => u.email)
    USR_SEED.forEach(s => { if (!emails.includes(s.email)) saved.unshift(s) })
    return saved
  } catch { return [...USR_SEED] }
}
function _usrSalvar() { localStorage.setItem(USR_KEY_MOCK, JSON.stringify(USUARIOS)) }
let USUARIOS = _usrCarregar()

// ── Permissões por Tipo ──
function carregarTipoFeatures() { try { return JSON.parse(localStorage.getItem(TIPO_FEATURES_KEY) || '{}') } catch { return {} } }
function salvarTipoFeatures(f)  { localStorage.setItem(TIPO_FEATURES_KEY, JSON.stringify(f)) }
function getFeaturesForTipo(tipo) {
  const f       = carregarTipoFeatures()[tipo] || {}
  const isGeral = tipo === 'supervisao_geral'
  const base = {
    comunicados:   f.comunicados !== false,
    relatorios:    isGeral ? f.relatorios !== false : !!f.relatorios,
    gerador_cotas: isGeral ? f.gerador_cotas !== false : !!f.gerador_cotas,
  }
  if (tipo === 'loja') {
    base.faturamento = f.faturamento !== false
    base.financeiro  = f.financeiro  !== false
  }
  return base
}

// ── Configuração de Supervisores Regionais ──
function carregarConfigSup() {
  try { return JSON.parse(localStorage.getItem(SUP_LOJAS_KEY) || '{}') } catch { return {} }
}
function salvarConfigSup(cfg) { localStorage.setItem(SUP_LOJAS_KEY, JSON.stringify(cfg)) }

// ── Lojas visíveis pelo usuário atual ──
function getLojasVisiveis() {
  if (currentUser?.tipo !== 'supervisao_regional') return LOJAS
  const cfg = carregarConfigSup()
  const ids = Object.prototype.hasOwnProperty.call(cfg, currentUser.email)
    ? cfg[currentUser.email]
    : (currentUser.lojasIds || [])
  return LOJAS.filter(l => ids.includes(l.id))
}

// ── Logout ──
function sair() { registrarLog('Logout'); setTimeout(() => { sessionStorage.removeItem(SESSION_KEY); window.location.href = 'login.html' }, 80) }
