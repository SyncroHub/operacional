// ── Admin Router — Navegação, páginas permitidas ──
// Dependências: state.js, auth.js, tipos-acesso.js

const BASE_PAGES = {
  super_admin:         ['dashboard','faturamento','financeiro','lojas','vendedores','relatorios','configuracoes','comunicados','gerador_cotas','regras','prev_receber','compras','gerador_compras','produto'],
  supervisao_geral:    ['dashboard','lojas','vendedores','relatorios','comunicados','gerador_cotas','regras','prev_receber','compras','gerador_compras','produto'],
  supervisao_regional: ['dashboard','lojas','vendedores','comunicados'],
  financeiro:          ['dashboard','faturamento','financeiro','lojas','relatorios','comunicados','prev_receber'],
  compras:             ['dashboard','lojas','vendedores','comunicados','compras','gerador_compras','produto'],
  rh_pessoal:          ['dashboard','comunicados'],
  administrativo:      ['dashboard','lojas','vendedores','relatorios','configuracoes','comunicados','produto'],
  gerador_cotas:       ['dashboard','gerador_cotas','comunicados'],
  prev_receber:        ['dashboard','prev_receber','comunicados'],
  gerador_compras:     ['dashboard','compras','gerador_compras','produto','comunicados'],
}

const _PERFIL_PAGES = {
  2:  ['dashboard','lojas','vendedores','relatorios','comunicados','gerador_cotas','regras','prev_receber'],
  3:  ['dashboard','lojas','vendedores','comunicados'],
  4:  ['dashboard','faturamento','financeiro','relatorios','comunicados','prev_receber'],
  5:  ['dashboard','lojas','vendedores','relatorios','comunicados','gerador_cotas'],
  6:  ['dashboard','lojas','vendedores','comunicados'],
  7:  ['dashboard','lojas','vendedores','relatorios','configuracoes','comunicados'],
  9:  ['dashboard','compras','gerador_compras','produto','comunicados'],
  11: ['dashboard','gerador_cotas','comunicados'],
  12: ['dashboard','prev_receber','comunicados'],
  13: ['dashboard','compras','gerador_compras','produto','comunicados'],
}

function _calcUserPages() {
  if (currentUser?.tipo === 'super_admin') return new Set(BASE_PAGES.super_admin)
  const sessTA = currentUser?.tiposAcesso || []
  if (sessTA.length > 0) {
    const pages = new Set(['dashboard','comunicados'])
    sessTA.forEach(id => (_PERFIL_PAGES[id] || []).forEach(p => pages.add(p)))
    return pages
  }
  const base = [...(BASE_PAGES[currentUser?.tipo] || ['dashboard'])]
  if (currentUser?.tipo === 'supervisao_regional') {
    const f = getFeaturesForTipo('supervisao_regional')
    if (f.relatorios)    base.push('relatorios')
    if (f.gerador_cotas) base.push('gerador_cotas')
  }
  if (currentUser?.tipo === 'supervisao_geral') {
    const f = getFeaturesForTipo('supervisao_geral')
    if (f.gerador_cotas) base.push('gerador_cotas')
  }
  return new Set(base)
}
const userPages = _calcUserPages()

const PAGE_TITLES = { dashboard:'Dashboard', faturamento:'Faturamento', financeiro:'Financeiro', lojas:'Lojas', vendedores:'Vendedores', relatorios:'Relatórios', configuracoes:'Configurações', comunicados:'Comunicados & Alertas', gerador_cotas:'Gerador de Cotas', regras:'Motor de Regras', prev_receber:'Gerador de Previsão a Receber', compras:'Pedidos de Compra', gerador_compras:'Gerador de Pedidos de Compra', produto:'Produtos' }
const PAGE_SUBS   = { dashboard:'Visão consolidada de todas as lojas', faturamento:'Acompanhamento de faturamento consolidado do grupo', financeiro:'Visão financeira consolidada do grupo', lojas:'Desempenho individual por loja', vendedores:'Todos os vendedores do grupo', relatorios:'Relatórios consolidados por módulo', configuracoes:'Gerencie usuários, perfis de acesso, log de auditoria e integração com o TOTVS Moda', comunicados:'Alertas de desempenho e notificações das lojas', gerador_cotas:'Motor de metas e projeção dinâmica de cotas por loja — Junho Comercial 2026', regras:'Disparo automático de alertas e notificações quando as condições comerciais e operacionais são atendidas', prev_receber:'Previsão de recebimento por loja com base em vendas, metas e ciclo comercial', compras:'Gestão de pedidos de compra — valores, fornecedores, datas de entrega e tipos de produtos', gerador_compras:'Criação e gestão de pedidos de compra por fornecedor, categoria e data de entrega', produto:'Cadastro, preços, custos e classificações do portfólio de produtos' }

function _navBase(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
  document.getElementById('page-'+page)?.classList.add('active')
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'))
  document.querySelectorAll(`.nav-item[data-page="${page}"]`).forEach(n => n.classList.add('active'))
  document.getElementById('headerTitle').textContent = PAGE_TITLES[page] || page
  document.getElementById('headerSub').textContent   = PAGE_SUBS[page]   || ''
  if (page==='dashboard')     { _dashRankPage=1; _dashBarrasPage=1; _dashVrankPage=1; _dashPrankPage=1; _dashAlerPage=1; _dashVencPage=1; renderDashboard() }
  if (page==='relatorios')    renderRelatorios()
  if (page==='lojas')         renderLojas()
  if (page==='vendedores')    renderVendedores()
  if (page==='usuarios')      renderUsuarios()
  if (page==='comunicados')   renderComunicados()
  if (page==='gerador_cotas') renderGeradorCotas()
  if (page==='regras')        renderRegrasPage()
  if (page==='prev_receber')  renderPrevReceber()
  if (page==='compras')         renderCompras()
  if (page==='gerador_compras') renderGeradorCompras()
  if (page==='configuracoes')   renderConfiguracoes()
  if (page==='produto')         renderProdutos()
  if (page==='financeiro')    finTab('pagar', document.querySelector('#finTabs .fin-tab'))
  if (page==='faturamento')   renderFaturamento()
}

function toggleNavGroup(groupId) {
  const sub     = document.getElementById(groupId)
  const chevron = document.getElementById(groupId + '-chevron')
  if (!sub) return
  const isOpen = sub.style.display !== 'none'
  sub.style.display = isOpen ? 'none' : ''
  if (chevron) chevron.style.transform = isOpen ? '' : 'rotate(90deg)'
}

function _openNavGroup(subId) {
  const sub     = document.getElementById(subId)
  const chevron = document.getElementById(subId + '-chevron')
  if (sub && sub.style.display === 'none') {
    sub.style.display = ''
    if (chevron) chevron.style.transform = 'rotate(90deg)'
  }
}

function goto(page, silent) {
  if (!userPages.has(page)) return
  if (['lojas','vendedores'].includes(page)) _openNavGroup('nav-sub-faturamento')
  _navBase(page)
  if (!silent) registrarLog('Acesso: ' + (PAGE_TITLES[page] || page))
}

function cfgTab(painel, btn) {
  ['usuarios','tipos_acesso','config','conexao_api'].forEach(p => {
    const el = document.getElementById('cfg-panel-' + p)
    if (el) el.style.display = p === painel ? '' : 'none'
  })
  document.querySelectorAll('#cfgTabs .fin-tab').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
  if (painel === 'usuarios')     renderUsuarios()
  if (painel === 'tipos_acesso') renderTiposAcesso()
  if (painel === 'conexao_api')  renderConexaoApi()
  if (painel === 'config') {
    if (isSuperAdmin) renderLog()
    else {
      const wrap = document.getElementById('cfg-log-wrap')
      if (wrap) wrap.innerHTML = '<p style="color:var(--sub);font-size:13px;padding:1rem 0">Acesso restrito a Super Admin.</p>'
    }
  }
}

function renderConfiguracoes() {
  const temCfg = userPages.has('configuracoes')
  const perm = {
    usuarios:     temCfg,
    tipos_acesso: temCfg,
    config:       isSuperAdmin,
    conexao_api:  temCfg,
  }
  const tabs = ['usuarios','tipos_acesso','config','conexao_api']
  tabs.forEach(p => {
    const tab = document.getElementById('cfg-tab-' + p)
    if (tab) tab.style.display = perm[p] ? '' : 'none'
  })
  const first = tabs.find(p => perm[p]) || 'usuarios'
  const firstBtn = document.getElementById('cfg-tab-' + first)
  cfgTab(first, firstBtn)
}

// ── Mobile sidebar ──
;(function _initMobileSidebar() {
  const btnH    = document.getElementById('btnHamburger')
  const overlay = document.getElementById('overlay')
  const sidebar = document.querySelector('.sidebar')
  if (btnH)    btnH.addEventListener('click', () => sidebar.classList.toggle('open'))
  if (overlay) overlay.addEventListener('click', () => { sidebar.classList.remove('open'); overlay.classList.remove('open') })
  if (btnH)    btnH.addEventListener('click', () => overlay.classList.toggle('open'))
})()
