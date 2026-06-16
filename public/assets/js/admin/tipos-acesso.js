// ── Admin Tipos de Acesso ──
// Dependências: state.js, auth.js

// ── Catálogo de módulos do sistema ──
const MODULOS_CATALOGO = [
  { id:1,  codigo:'dashboard',     nome:'Dashboard',        categoria:'gerencial'      },
  { id:2,  codigo:'vendas',        nome:'Vendas',           categoria:'operacional'    },
  { id:3,  codigo:'metas_cotas',   nome:'Metas e Cotas',    categoria:'operacional'    },
  { id:4,  codigo:'faturamento',   nome:'Faturamento',      categoria:'financeiro'     },
  { id:7,  codigo:'metricas',      nome:'Métricas',         categoria:'gerencial'      },
  { id:10, codigo:'usuarios',      nome:'Usuários',         categoria:'administrativo' },
  { id:11, codigo:'configuracoes', nome:'Configurações',    categoria:'administrativo' },
  { id:12, codigo:'auditoria',     nome:'Auditoria',        categoria:'administrativo' },
  { id:13, codigo:'financeiro',    nome:'Financeiro',       categoria:'financeiro'     },
  { id:14, codigo:'produto',        nome:'Produto',             categoria:'operacional' },
  { id:15, codigo:'regras',         nome:'Motor de Regras',     categoria:'operacional' },
  { id:16, codigo:'compras',        nome:'Compras',             categoria:'operacional' },
  { id:17, codigo:'gerador_cotas',  nome:'Gerador de Cotas',    categoria:'operacional' },
  { id:18, codigo:'prev_receber',   nome:'Prev. a Receber',     categoria:'financeiro'  },
  { id:19, codigo:'gerador_compras',nome:'Gerador de Pedidos',  categoria:'operacional' },
]

const FUNCS_CATALOGO = [
  { id:3,  moduloId:2,  codigo:'vendas_por_vendedor',    nome:'Detalhe por vendedor'      },
  { id:5,  moduloId:2,  codigo:'vendas_lancar',          nome:'Lançar venda manual'       },
  { id:6,  moduloId:3,  codigo:'cotas_gerar',            nome:'Gerar cotas'               },
  { id:7,  moduloId:3,  codigo:'cotas_editar',           nome:'Editar cotas'              },
  { id:19, moduloId:10, codigo:'usuarios_criar',         nome:'Criar usuário'             },
  { id:20, moduloId:10, codigo:'usuarios_editar',        nome:'Editar usuário'            },
  { id:21, moduloId:10, codigo:'usuarios_desativar',     nome:'Desativar usuário'         },
  { id:22, moduloId:10, codigo:'tipos_acesso_gerenciar', nome:'Gerenciar tipos de acesso' },
  { id:25, moduloId:13, codigo:'financeiro_visualizar',  nome:'Visualizar financeiro'     },
  { id:26, moduloId:14, codigo:'produto_visualizar',     nome:'Visualizar produtos'       },
  { id:27, moduloId:14, codigo:'produto_editar',         nome:'Editar produtos'           },
  { id:28, moduloId:15, codigo:'regras_gerenciar',       nome:'Gerenciar regras'          },
  { id:29, moduloId:16, codigo:'compras_gerenciar',        nome:'Gerenciar compras'              },
  { id:30, moduloId:17, codigo:'cotas_gerenciar',          nome:'Gerar e editar cotas'           },
  { id:31, moduloId:18, codigo:'prev_receber_gerenciar',   nome:'Gerenciar previsão a receber'   },
  { id:32, moduloId:19, codigo:'ped_compras_criar',        nome:'Criar pedido de compra'         },
]

const RELS_CATALOGO = [
  { id:1,  moduloId:1,  codigo:'rel_kpi_diario',              nome:'KPIs Diários'              },
  { id:2,  moduloId:1,  codigo:'rel_ranking_lojas',           nome:'Ranking de Lojas'          },
  { id:3,  moduloId:2,  codigo:'rel_vendas_periodo',          nome:'Vendas por Período'        },
  { id:4,  moduloId:2,  codigo:'rel_vendas_vendedor',         nome:'Performance por Vendedor'  },
  { id:5,  moduloId:2,  codigo:'rel_vendas_comparativo_ly',   nome:'Comparativo Ano Anterior'  },
  { id:6,  moduloId:2,  codigo:'rel_vendas_exportavel',       nome:'Exportação de Vendas'      },
  { id:7,  moduloId:3,  codigo:'rel_atingimento_mensal',      nome:'Atingimento Mensal'        },
  { id:8,  moduloId:3,  codigo:'rel_projecao_fechamento',     nome:'Projeção de Fechamento'    },
  { id:9,  moduloId:3,  codigo:'rel_curva_diaria',            nome:'Curva Diária'              },
  { id:10, moduloId:4,  codigo:'rel_faturamento_mensal',      nome:'Faturamento Mensal'        },
  { id:11, moduloId:4,  codigo:'rel_margem_contribuicao',     nome:'Margem de Contribuição'    },
  { id:17, moduloId:12, codigo:'rel_log_acessos',             nome:'Log de Acessos'            },
  { id:18, moduloId:12, codigo:'rel_permissoes_usuarios',     nome:'Permissões por Usuário'    },
  { id:20, moduloId:14, codigo:'rel_produtos_catalogo',       nome:'Catálogo de Produtos'      },
  { id:21, moduloId:14, codigo:'rel_produtos_precificacao',   nome:'Relatório de Precificação' },
  { id:22, moduloId:16, codigo:'rel_compras_pedidos',         nome:'Pedidos de Compra'         },
  { id:23, moduloId:17, codigo:'rel_cotas_historico',         nome:'Histórico de Cotas'        },
  { id:24, moduloId:18, codigo:'rel_prev_receber',            nome:'Previsão a Receber'        },
  { id:25, moduloId:19, codigo:'rel_ped_compras_historico',   nome:'Histórico de Pedidos'      },
]

function carregarTiposAcesso() { return null }
function _carregarCustomTA() {
  try { return JSON.parse(localStorage.getItem(TA_KEY) || '[]') } catch { return [] }
}
function salvarTiposAcessoStorage(arr) {
  localStorage.setItem(TA_KEY, JSON.stringify(arr.filter(t => !t.sistema)))
}

let TIPOS_ACESSO = carregarTiposAcesso() || [
  { id:1, nome:'Acesso Completo', descricao:'Super Admin — acesso irrestrito',
    cor:'#ef4444', sistema:true, ativo:true,
    moduloIds: MODULOS_CATALOGO.map(m=>m.id), funcIds: FUNCS_CATALOGO.map(f=>f.id), relIds: RELS_CATALOGO.map(r=>r.id) },
  { id:2, nome:'Supervisão Geral', descricao:'Visibilidade total do grupo — lojas, vendedores, relatórios, cotas, produtos e previsões',
    cor:'#7c3aed', sistema:true, ativo:true, moduloIds:[1,2,3,7,14,17,18], funcIds:[3,6,7,26,30,31], relIds:[1,2,3,4,5,6,7,8,9,20,21,23,24] },
  { id:3, nome:'Supervisão Regional', descricao:'Acompanhamento de vendas, metas e atingimento das lojas da região atribuída',
    cor:'#f59e0b', sistema:true, ativo:true, moduloIds:[1,2,3,7], funcIds:[3,7], relIds:[1,2,3,4,7,8,9] },
  { id:4, nome:'Acesso Financeiro', descricao:'Financeiro, contas a pagar/receber, saldo bancário e relatórios financeiros',
    cor:'#10b981', sistema:true, ativo:true, moduloIds:[1,4,7,13], funcIds:[25], relIds:[1,2,10,11] },
  { id:5, nome:'Acesso Comercial', descricao:'Vendas, metas, cotas, compras e catálogo de produtos',
    cor:'#f97316', sistema:true, ativo:true, moduloIds:[1,2,3,7,14,16,17], funcIds:[3,6,7,26,27,29,30], relIds:[1,2,3,4,5,6,7,8,9,20,21,22,23] },
  { id:6, nome:'Operação Loja', descricao:'Dashboard da loja, lançamento de vendas e consulta de cotas e metas',
    cor:'#3b82f6', sistema:true, ativo:true, moduloIds:[1,2,3,7], funcIds:[3,5,7], relIds:[1,3,7,8,9] },
  { id:7, nome:'Administrativo', descricao:'Gestão de usuários, perfis de acesso, log de auditoria e configurações do sistema',
    cor:'#64748b', sistema:true, ativo:true, moduloIds:[1,10,11,12], funcIds:[19,20,21,22], relIds:[1,2,17,18] },
  { id:8, nome:'PDV Loja', descricao:'Perfil padrão do PDV — acesso completo a todas as funcionalidades disponíveis para a loja',
    cor:'#2dbf7e', sistema:true, ativo:true,
    moduloIds: MODULOS_CATALOGO.map(m=>m.id), funcIds: FUNCS_CATALOGO.map(f=>f.id), relIds: RELS_CATALOGO.map(r=>r.id) },
  { id:9, nome:'Gestão de Compras', descricao:'Compras, pedidos, catálogo de produtos e fornecedores',
    cor:'#0ea5e9', sistema:true, ativo:true, moduloIds:[1,14,16,19], funcIds:[26,27,29,32], relIds:[1,20,21,22,25] },
  { id:10, nome:'Motor de Regras', descricao:'Criação e gestão de regras comerciais e operacionais automáticas',
    cor:'#8b5cf6', sistema:true, ativo:true, moduloIds:[1,15], funcIds:[28], relIds:[1,2] },
  { id:11, nome:'Gerador de Cotas', descricao:'Geração, configuração e edição de cotas por loja e período comercial',
    cor:'#06b6d4', sistema:true, ativo:true, moduloIds:[1,3,17], funcIds:[6,7,30], relIds:[1,7,8,9,23] },
  { id:12, nome:'Prev. a Receber', descricao:'Previsão de recebimento e análise de fluxo de caixa por loja',
    cor:'#14b8a6', sistema:true, ativo:true, moduloIds:[1,18], funcIds:[31], relIds:[1,24] },
  { id:13, nome:'Gerador de Pedidos', descricao:'Criação e gestão de pedidos de compra por fornecedor, categoria e data de entrega',
    cor:'#f59e0b', sistema:true, ativo:true, moduloIds:[1,16,19], funcIds:[29,32], relIds:[1,22,25] },
]

// Mescla perfis customizados
;(function() {
  const raw    = _carregarCustomTA()
  const custom = raw.filter(c => !c.sistema)
  if (raw.length !== custom.length) localStorage.setItem(TA_KEY, JSON.stringify(custom))
  const seedIds = new Set(TIPOS_ACESSO.map(t => t.id))
  custom.forEach(c => { if (!seedIds.has(c.id)) TIPOS_ACESSO.push(c) })
})()

// ── Controle de funcionalidades por perfil ──
const userFuncIds = (function() {
  if (isSuperAdmin) return new Set(FUNCS_CATALOGO.map(f => f.id))
  const sessTA = currentUser?.tiposAcesso || []
  if (!sessTA.length) return new Set(FUNCS_CATALOGO.map(f => f.id))
  const ids = new Set()
  sessTA.forEach(taId => {
    const ta = TIPOS_ACESSO.find(t => t.id === taId)
    if (ta) ta.funcIds.forEach(id => ids.add(id))
  })
  return ids
})()

function userCan(funcCodigo) {
  if (isSuperAdmin) return true
  const func = FUNCS_CATALOGO.find(f => f.codigo === funcCodigo)
  return func ? userFuncIds.has(func.id) : false
}

let _taEditingId = null
const TA_CORES = ['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#06b6d4','#6366f1','#ec4899','#1a3068','#64748b']

function renderTiposAcesso() {
  const btnNovoTA = document.querySelector('#cfg-panel-tipos_acesso .btn.btn-primary')
  if (btnNovoTA) btnNovoTA.style.display = userCan('tipos_acesso_gerenciar') ? '' : 'none'

  const metricsEl = document.getElementById('ta-metrics')
  if (metricsEl) {
    const total  = TIPOS_ACESSO.length
    const ativos = TIPOS_ACESSO.filter(t => t.ativo).length
    const totalMods = new Set(TIPOS_ACESSO.flatMap(t => t.moduloIds)).size
    const totalRels = new Set(TIPOS_ACESSO.flatMap(t => t.relIds)).size
    const CARDS = [
      { label:'Total de Perfis',  value:total,    bg:'rgba(26,48,104,.08)',  stroke:'#1a3068', icon:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
      { label:'Perfis Ativos',    value:ativos,   bg:'rgba(45,191,126,.10)', stroke:'#2dbf7e', icon:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' },
      { label:'Módulos Cobertos', value:totalMods,bg:'rgba(99,102,241,.10)', stroke:'#6366f1', icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>' },
      { label:'Relatórios',       value:totalRels,bg:'rgba(245,158,11,.10)', stroke:'#f59e0b', icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>' },
    ]
    metricsEl.innerHTML = CARDS.map(c => `
      <div class="usr-metric-card">
        <div class="usr-metric-icon" style="background:${c.bg}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${c.icon}</svg>
        </div>
        <div>
          <p class="usr-metric-label">${c.label}</p>
          <p class="usr-metric-value">${c.value}</p>
        </div>
      </div>`).join('')
  }

  const countEl = document.getElementById('ta-count')
  const tbody   = document.getElementById('ta-tbody')
  if (!tbody) return
  if (countEl) countEl.textContent = `${TIPOS_ACESSO.length} perfil${TIPOS_ACESSO.length !== 1 ? 'is' : ''}`

  if (!TIPOS_ACESSO.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum tipo de acesso cadastrado.</td></tr>`
    return
  }

  tbody.innerHTML = TIPOS_ACESSO.map(ta => {
    const mods  = ta.moduloIds.map(id => MODULOS_CATALOGO.find(m => m.id === id)?.nome).filter(Boolean)
    const usuariosVinc = USUARIOS.filter(u => (u.tiposAcesso||[]).includes(ta.id)).length
    const chips = mods.slice(0,3).map(n => `<span class="ta-mod-chip">${n}</span>`).join('')
    const mais  = mods.length > 3 ? `<span class="ta-mod-chip" style="background:rgba(108,117,125,.12);color:var(--sub)">+${mods.length-3}</span>` : ''
    const statusBadge = ta.ativo ? `<span class="badge badge-green">Ativo</span>` : `<span class="badge badge-gray">Inativo</span>`
    const sistBadge = ta.sistema ? `<span class="badge badge-navy" style="font-size:9px;padding:1px 6px;margin-left:4px">sistema</span>` : ''
    const editBtn = userCan('tipos_acesso_gerenciar') ? `<button title="Editar" onclick="abrirModalTipoAcesso(${ta.id})" style="background:none;border:none;cursor:pointer;padding:5px;border-radius:6px;color:var(--sub);display:inline-flex;align-items:center;transition:background .15s,color .15s" onmouseover="this.style.background='var(--surface2)';this.style.color='var(--navy)'" onmouseout="this.style.background='none';this.style.color='var(--sub)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>` : ''
    const delBtn = (userCan('tipos_acesso_gerenciar') && !ta.sistema) ? `<button title="Remover" onclick="removerTipoAcesso(${ta.id})" style="background:none;border:none;cursor:pointer;padding:5px;border-radius:6px;color:var(--sub);display:inline-flex;align-items:center;transition:background .15s,color .15s" onmouseover="this.style.background='rgba(220,53,69,.08)';this.style.color='var(--red)'" onmouseout="this.style.background='none';this.style.color='var(--sub)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>` : ''
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="ta-dot" style="background:${ta.cor}"></span>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--text)">${ta.nome}${sistBadge}</div>
            <div style="font-size:11px;color:var(--sub)">${ta.descricao}</div>
          </div>
        </div>
      </td>
      <td><div class="ta-mod-list">${chips}${mais}</div></td>
      <td style="font-size:13px;color:var(--sub)">${ta.funcIds.length}</td>
      <td style="font-size:13px;color:var(--sub)">${ta.relIds.length}</td>
      <td style="font-size:13px;color:var(--sub)">${usuariosVinc}</td>
      <td>${statusBadge}</td>
      <td style="white-space:nowrap"><div style="display:flex;gap:2px;justify-content:flex-end">${editBtn}${delBtn}</div></td>
    </tr>`
  }).join('')
}

function taModalTab(panel, btn) {
  ['perfil','permissoes'].forEach(p => {
    const el = document.getElementById('ta-panel-' + p)
    if (el) el.style.display = p === panel ? '' : 'none'
  })
  document.querySelectorAll('#taModalTabs .modal-inner-tab').forEach(t => t.classList.remove('active'))
  if (btn) btn.classList.add('active')
}

function abrirModalTipoAcesso(id) {
  if (!userCan('tipos_acesso_gerenciar')) return
  _taEditingId = id || null
  const ta = id ? TIPOS_ACESSO.find(t => t.id === id) : null
  document.getElementById('modalTATitle').textContent    = id ? 'Editar Tipo de Acesso' : 'Novo Tipo de Acesso'
  document.getElementById('modalTASubtitle').textContent = ta ? ta.nome : 'Preencha os dados do novo perfil'
  document.getElementById('ta-nome').value      = ta?.nome      || ''
  document.getElementById('ta-descricao').value = ta?.descricao || ''
  taModalTab('perfil', document.querySelector('#taModalTabs .modal-inner-tab'))
  const corAtual = ta?.cor || TA_CORES[0]
  document.getElementById('ta-color-picker').innerHTML = TA_CORES.map(c =>
    `<span class="ta-color-swatch${c === corAtual ? ' selected' : ''}" style="background:${c}" data-cor="${c}" onclick="taSelectCor(this)"></span>`
  ).join('')
  _taRenderModulos(ta?.moduloIds || [])
  _taRenderFuncsRels(ta?.moduloIds || [], ta?.funcIds || [], ta?.relIds || [])
  document.getElementById('modalTipoAcesso').classList.add('open')
}

function taSelectCor(el) {
  document.querySelectorAll('#ta-color-picker .ta-color-swatch').forEach(s => s.classList.remove('selected'))
  el.classList.add('selected')
}

function _taRenderModulos(selecionados) {
  document.getElementById('ta-modulos-checks').innerHTML = MODULOS_CATALOGO.map(m =>
    `<label class="ta-check-item">
      <input type="checkbox" value="${m.id}" ${selecionados.includes(m.id) ? 'checked' : ''}
        onchange="_taOnModuloChange()">
      ${m.nome}
    </label>`
  ).join('')
}

function _taOnModuloChange() {
  const sel = _taGetCheckedModulos()
  const funcAtivos = [...document.querySelectorAll('#ta-funcs-checks input:checked')].map(cb => parseInt(cb.value))
  const relAtivos  = [...document.querySelectorAll('#ta-rels-checks input:checked')].map(cb => parseInt(cb.value))
  _taRenderFuncsRels(sel, funcAtivos, relAtivos)
}

function _taRenderFuncsRels(moduloIds, funcSel, relSel) {
  const funcs = FUNCS_CATALOGO.filter(f => moduloIds.includes(f.moduloId))
  const rels  = RELS_CATALOGO.filter(r => moduloIds.includes(r.moduloId))
  const funcsEl = document.getElementById('ta-funcs-checks')
  const relsEl  = document.getElementById('ta-rels-checks')
  funcsEl.innerHTML = funcs.length
    ? funcs.map(f => `<label class="ta-check-item"><input type="checkbox" value="${f.id}" ${funcSel.includes(f.id) ? 'checked' : ''}> ${f.nome}</label>`).join('')
    : `<span style="font-size:12px;color:var(--sub);grid-column:1/-1">Selecione módulos para ver as funcionalidades.</span>`
  relsEl.innerHTML = rels.length
    ? rels.map(r => `<label class="ta-check-item"><input type="checkbox" value="${r.id}" ${relSel.includes(r.id) ? 'checked' : ''}> ${r.nome}</label>`).join('')
    : `<span style="font-size:12px;color:var(--sub);grid-column:1/-1">Selecione módulos para ver os relatórios.</span>`
}

function _taGetCheckedModulos() {
  return [...document.querySelectorAll('#ta-modulos-checks input:checked')].map(cb => parseInt(cb.value))
}

function salvarTipoAcesso() {
  if (!userCan('tipos_acesso_gerenciar')) return
  const nome      = document.getElementById('ta-nome').value.trim()
  const descricao = document.getElementById('ta-descricao').value.trim()
  const cor       = document.querySelector('#ta-color-picker .ta-color-swatch.selected')?.dataset.cor || TA_CORES[0]
  if (!nome) { toast('Informe o nome do tipo de acesso.'); return }

  const moduloIds = _taGetCheckedModulos()
  const funcIds   = [...document.querySelectorAll('#ta-funcs-checks input:checked')].map(cb => parseInt(cb.value))
  const relIds    = [...document.querySelectorAll('#ta-rels-checks input:checked')].map(cb => parseInt(cb.value))

  if (_taEditingId) {
    const ta = TIPOS_ACESSO.find(t => t.id === _taEditingId)
    if (ta) Object.assign(ta, { nome, descricao, cor, moduloIds, funcIds, relIds })
    toast('Tipo de acesso atualizado.')
  } else {
    if (TIPOS_ACESSO.find(t => t.nome.toLowerCase() === nome.toLowerCase())) {
      toast('Já existe um tipo de acesso com esse nome.'); return
    }
    TIPOS_ACESSO.push({ id: Date.now(), nome, descricao, cor, sistema: false, ativo: true, moduloIds, funcIds, relIds })
    toast('Tipo de acesso criado!')
  }
  salvarTiposAcessoStorage(TIPOS_ACESSO)
  fecharModal('modalTipoAcesso')
  renderTiposAcesso()
}

function removerTipoAcesso(id) {
  if (!userCan('tipos_acesso_gerenciar')) return
  const ta = TIPOS_ACESSO.find(t => t.id === id)
  if (!ta) return
  if (ta.sistema) { toast('Tipos de acesso do sistema não podem ser removidos.'); return }
  const vinculados = USUARIOS.filter(u => (u.tiposAcesso||[]).includes(id)).length
  if (vinculados > 0) { toast(`Este perfil está vinculado a ${vinculados} usuário(s). Desvincule antes de remover.`); return }
  if (!confirm(`Remover o tipo de acesso "${ta.nome}"?`)) return
  TIPOS_ACESSO = TIPOS_ACESSO.filter(t => t.id !== id)
  salvarTiposAcessoStorage(TIPOS_ACESSO)
  renderTiposAcesso()
  toast('Tipo de acesso removido.')
}

function _preencherTiposAcessoModal(selecionados, tipo) {
  const el = document.getElementById('mu-tipos-acesso-checkboxes')
  if (!el) return
  const nomesPermitidos = TIPO_PERFIS[tipo] || []
  const isPDVLoja       = tipo === 'loja'
  const lista = nomesPermitidos.length
    ? TIPOS_ACESSO.filter(t => t.ativo && nomesPermitidos.includes(t.nome))
    : TIPOS_ACESSO.filter(t => t.ativo)
  const efetivos = isPDVLoja
    ? lista.map(t => t.id)
    : (selecionados?.length ? selecionados : lista.map(t => t.id))
  el.innerHTML = lista.map(t => {
    const checked  = efetivos.includes(t.id)
    const disabled = isPDVLoja
    return `<label class="ta-check-item" style="${disabled ? 'opacity:.7;pointer-events:none' : ''}">
      <input type="checkbox" value="${t.id}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
      <span class="ta-dot" style="background:${t.cor}"></span>
      ${t.nome}${disabled ? ' <span style="font-size:10px;color:var(--green)">(padrão)</span>' : ''}
    </label>`
  }).join('')
  if (!lista.length) el.innerHTML = '<span style="font-size:12px;color:var(--sub)">Nenhum perfil disponível para este tipo.</span>'
}
