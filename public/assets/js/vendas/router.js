// ── Vendas Router — Navegação ──
// Dependências: state.js, auth.js

const PAGE_LABELS = {
  resumo: 'Dashboard', analise: 'Dados Gerais',
  faturamento: 'Faturamento', financeiro: 'Financeiro',
  relatorios: 'Gestão de Comissão', relat: 'Relatórios',
  vendedor: 'Vendedor', config: 'Informações Gerais', comunicados: 'Comunicados',
  cotas: 'Consulta de Cotas'
}

const MODULOS_LOJA_RESTRITOS = ['financeiro']

function _getLojaFeatures() {
  try { return JSON.parse(localStorage.getItem('adm_tipo_features') || '{}')['loja'] || {} } catch { return {} }
}

function _setupModulosLoja() {
  const f = _getLojaFeatures()
  const showFat = f.faturamento !== false
  const showFin = f.financeiro  !== false
  const li_fat = document.getElementById('nav-li-faturamento')
  const li_fin = document.getElementById('nav-li-financeiro')
  if (li_fat) li_fat.style.display = showFat ? '' : 'none'
  if (li_fin) li_fin.style.display = showFin ? '' : 'none'
}

function goto(page, vid) {
  if (MODULOS_LOJA_RESTRITOS.includes(page) && _getLojaFeatures()[page] === false) return
  closeSidebar()
  currentVid = vid
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
  const el = document.getElementById('page-' + page)
  if (el) el.classList.add('active')
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'))
  document.querySelectorAll(`.nav-item[data-page="${page}"]`).forEach(n => n.classList.add('active'))
  if (page === 'vendedor' && vid) {
    document.querySelectorAll(`.nav-item[data-vid="${vid}"]`).forEach(n => n.classList.add('active'))
  }
  setText('headerPage', PAGE_LABELS[page] || page)
  if (page === 'resumo')          renderResumo()
  if (page === 'analise')         analiseTabReset()
  if (page === 'vendedor' && vid) renderVendedor(vid)
  if (page === 'relatorios')      renderRelatorios()
  if (page === 'relat')           renderRelatoriosLoja()
  if (page === 'config')          { renderConfig(); renderSupRegionalLoja() }
  if (page === 'comunicados')     renderComunicadosLoja()
  if (page === 'cotas')           renderCotas()
  if (page === 'faturamento')     renderFaturamento()
  if (page === 'financeiro')      renderFinanceiro()
}

function cfgTab(tab, btn) {
  ['loja','indicadores'].forEach(t => {
    document.getElementById('cfg-panel-'+t).style.display = t===tab ? '' : 'none'
  })
  document.querySelectorAll('#cfgTabs .tab').forEach(t => t.classList.remove('active'))
  btn.classList.add('active')
}

function analiseTab(tab, btn) {
  ['previsibilidade','dezenas'].forEach(t => {
    document.getElementById('analise-panel-'+t).style.display = t===tab ? '' : 'none'
  })
  document.querySelectorAll('#analiseTabs .btn').forEach(t => { t.classList.remove('btn-primary'); t.classList.add('btn-ghost') })
  btn.classList.remove('btn-ghost'); btn.classList.add('btn-primary')
  if (tab === 'previsibilidade') renderPrevisibilidade()
  if (tab === 'dezenas')         renderDezenas()
}

function analiseTabReset() {
  document.getElementById('analise-panel-previsibilidade').style.display = ''
  document.getElementById('analise-panel-dezenas').style.display = 'none'
  document.querySelectorAll('#analiseTabs .btn').forEach((t,i) => {
    if (i===0) { t.classList.remove('btn-ghost');   t.classList.add('btn-primary') }
    else       { t.classList.remove('btn-primary'); t.classList.add('btn-ghost')   }
  })
  renderPrevisibilidade()
}

function vtab(tab, btn) {
  ['lancamento','produtos'].forEach(t => {
    document.getElementById('tab-'+t).style.display = t===tab ? '' : 'none'
  })
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'))
  btn.classList.add('active')
  if (tab === 'produtos' && currentVid) renderProdutosVendedor(currentVid)
}

// ── Sidebar mobile ──
function openSidebar()  { document.getElementById('sidebar').classList.add('open');    document.getElementById('overlay').classList.add('open') }
function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('overlay').classList.remove('open') }

function updateStoreUI() {
  const nome  = S.cfg.nome || sessionStorage.getItem('pvd_loja') || localStorage.getItem('pvd_loja') || '—'
  const sess  = JSON.parse(sessionStorage.getItem('adm_user') || 'null')
  const cargo = sess?.cargo || 'Loja'
  setText('sidebarUserName', nome)
  setText('sidebarUserRole', cargo)
  setText('headerBadge', cargo)
  const avatarEl = document.getElementById('sidebarUserAvatar')
  if (avatarEl) {
    const initials = nome.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '—'
    avatarEl.textContent = initials
  }
}
