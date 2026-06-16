// ── Admin Usuários ──
// Dependências: state.js, auth.js, tipos-acesso.js

const CARGO_LABEL_ADM = {
  super_admin:'Super Admin', supervisao_geral:'Supervisão Geral',
  supervisao_regional:'Sup. Regional', loja:'Loja', pdv:'PDV',
  financeiro:'Financeiro', compras:'Compras',
  rh_pessoal:'RH / Pessoal', administrativo:'Administrativo',
  gerador_cotas:'Ger. de Cotas', prev_receber:'Prev. a Receber', gerador_compras:'Ger. de Pedidos',
}
const CARGO_LABEL = {
  super_admin:'Super Admin', supervisao_geral:'Supervisão Geral',
  supervisao_regional:'Supervisão Regional', loja:'Loja', pdv:'PDV',
  financeiro:'Financeiro', compras:'Compras', rh_pessoal:'RH / Pessoal', administrativo:'Administrativo',
  gerador_cotas:'Gerador de Cotas', prev_receber:'Prev. a Receber', gerador_compras:'Gerador de Pedidos',
}
const NIVEL_MAP = { super_admin:5, supervisao_geral:4, supervisao_regional:3, loja:1, pdv:1,
  financeiro:3, compras:3, rh_pessoal:3, administrativo:3,
  gerador_cotas:3, prev_receber:3, gerador_compras:3 }

const TIPO_PERFIS = {
  super_admin:         ['Acesso Completo'],
  supervisao_geral:    ['Supervisão Geral'],
  supervisao_regional: ['Supervisão Regional'],
  financeiro:          ['Acesso Financeiro'],
  compras:             ['Acesso Comercial', 'Gestão de Compras'],
  rh_pessoal:          ['Administrativo'],
  administrativo:      ['Administrativo'],
  loja:                ['PDV Loja'],
  pdv:                 ['PDV Loja'],
  gerador_cotas:       ['Gerador de Cotas'],
  prev_receber:        ['Prev. a Receber'],
  gerador_compras:     ['Gerador de Pedidos'],
}

function usrInitials(nome) {
  return nome.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}
function usrAvatarColor(tipo, ativo) {
  if (!ativo) return '#adb5bd'
  return {
    super_admin:'#1a3068', supervisao_geral:'#7c3aed', supervisao_regional:'#d97706',
    loja:'#2dbf7e', financeiro:'#0ea5e9', compras:'#f59e0b',
    rh_pessoal:'#ec4899', administrativo:'#64748b',
  }[tipo] || '#6c757d'
}

function usrApplyFilters() {
  _usrSearch       = (document.getElementById('usr-search')?.value || '').toLowerCase()
  _usrFilterTipo   = document.getElementById('usr-filter-tipo')?.value   || ''
  _usrFilterStatus = document.getElementById('usr-filter-status')?.value || ''
  _usrFilterTA     = document.getElementById('usr-filter-ta')?.value     || ''
  _usrPage = 1
  renderUsuarios()
}

function usrResetFilters() {
  const s  = document.getElementById('usr-search');        if (s)  s.value  = ''
  const t  = document.getElementById('usr-filter-tipo');   if (t)  t.value  = ''
  const st = document.getElementById('usr-filter-status'); if (st) st.value = ''
  const ta = document.getElementById('usr-filter-ta');     if (ta) ta.value = ''
  _usrSearch = ''; _usrFilterTipo = ''; _usrFilterStatus = ''; _usrFilterTA = ''; _usrPage = 1
  renderUsuarios()
}

function _usrPopularFiltroTA() {
  const sel = document.getElementById('usr-filter-ta')
  if (!sel) return
  const atual = sel.value
  sel.innerHTML = '<option value="">Todos</option>' +
    TIPOS_ACESSO.filter(t=>t.ativo).map(t=>`<option value="${t.id}">${t.nome}</option>`).join('')
  if (atual) sel.value = atual
}

function usrGoPage(p) {
  const pages = Math.max(1, Math.ceil(_usrGetFiltered().length / _usrPerPage))
  if (p < 1 || p > pages) return
  _usrPage = p
  renderUsuarios()
}

function _usrGetFiltered() {
  return USUARIOS.filter(u => {
    const matchSearch = !_usrSearch || u.nome.toLowerCase().includes(_usrSearch) || u.email.toLowerCase().includes(_usrSearch)
    const matchTipo   = !_usrFilterTipo   || u.tipo === _usrFilterTipo
    const matchStatus = !_usrFilterStatus || (_usrFilterStatus === 'ativo' ? u.ativo : !u.ativo)
    const matchTA     = !_usrFilterTA     || (u.tiposAcesso||[]).includes(parseInt(_usrFilterTA))
    return matchSearch && matchTipo && matchStatus && matchTA
  })
}

function usrToggleStatus(id) {
  if (!userCan('usuarios_desativar')) return
  const u = USUARIOS.find(x => x.id === id); if (!u) return
  u.ativo = !u.ativo
  _usrSalvar()
  registrarLog('Usuário ' + (u.ativo ? 'ativado' : 'desativado'))
  renderUsuarios()
  toast(u.ativo ? 'Usuário ativado.' : 'Usuário desativado.')
}

function renderUsuarios() {
  _usrPopularFiltroTA()
  const cfg = carregarConfigSup()

  const btnNovoUsr = document.querySelector('#cfg-panel-usuarios .btn.btn-primary')
  if (btnNovoUsr) btnNovoUsr.style.display = userCan('usuarios_criar') ? '' : 'none'

  const metricsEl = document.getElementById('usr-metrics')
  if (metricsEl) {
    const total  = USUARIOS.length
    const admins = USUARIOS.filter(u => TIPOS_GESTAO.has(u.tipo) || u.tipo === 'super_admin').length
    const sups   = USUARIOS.filter(u => u.tipo === 'supervisao_regional').length
    const lojas  = USUARIOS.filter(u => u.tipo === 'loja').length
    const inat   = USUARIOS.filter(u => !u.ativo).length
    const CARDS = [
      { label:'Total de Usuários', value:total,  bg:'rgba(26,48,104,.08)',  stroke:'#1a3068', icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
      { label:'Super Admin',       value:admins, bg:'rgba(45,191,126,.10)', stroke:'#2dbf7e', icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
      { label:'Supervisões',       value:sups,   bg:'rgba(124,58,237,.10)', stroke:'#7c3aed', icon:'<circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>' },
      { label:'Lojas',             value:lojas,  bg:'rgba(45,191,126,.10)', stroke:'#16a360', icon:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
      { label:'Inativos',          value:inat,   bg:'rgba(220,53,69,.08)',  stroke:'#dc3545', icon:'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>' },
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

  const filtered = _usrGetFiltered()
  const total    = filtered.length
  const pages    = Math.max(1, Math.ceil(total / _usrPerPage))
  if (_usrPage > pages) _usrPage = pages
  const start = (_usrPage - 1) * _usrPerPage
  const slice = filtered.slice(start, start + _usrPerPage)

  const countEl = document.getElementById('usr-count')
  if (countEl) countEl.textContent = `${total} usuário${total !== 1 ? 's' : ''}`

  document.getElementById('usuarios-tbody').innerHTML = slice.length === 0
    ? `<tr><td colspan="5" style="text-align:center;color:var(--sub);font-size:13px;padding:2rem">Nenhum usuário encontrado.</td></tr>`
    : slice.map(u => {
        let lojasTexto
        if (u.tipo === 'super_admin' || TIPOS_GESTAO.has(u.tipo) || TIPOS_DEPT.has(u.tipo)) {
          lojasTexto = 'Acesso global'
        } else if (u.tipo === 'supervisao_regional') {
          const ids = Object.prototype.hasOwnProperty.call(cfg, u.email) ? cfg[u.email] : (u.lojasIds||[])
          lojasTexto = ids.length > 0 ? ids.length + (ids.length === 1 ? ' loja' : ' lojas') : 'Nenhuma loja'
        } else if (u.tipo === 'loja') {
          lojasTexto = LOJAS.find(l=>l.id===u.lojaId)?.nome || u.nome
        } else {
          lojasTexto = '—'
        }
        const color    = usrAvatarColor(u.tipo, u.ativo)
        const initials = usrInitials(u.nome)
        return `<tr>
          <td>
            <div class="usr-cell">
              <div class="usr-avatar" style="background:${color}">${initials}</div>
              <div>
                <div class="usr-name">${u.nome}</div>
                <div class="usr-email">${u.email}</div>
              </div>
            </div>
          </td>
          <td><span class="badge ${nivelBadge(u.nivel)}">${CARGO_LABEL_ADM[u.tipo] || u.cargo}</span></td>
          <td style="max-width:220px">
            <div style="font-size:12px;color:var(--sub);margin-bottom:3px">${lojasTexto}</div>
            <div style="display:flex;flex-wrap:wrap;gap:3px">${(u.tiposAcesso||[]).map(taId=>{const ta=TIPOS_ACESSO.find(t=>t.id===taId);return ta?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:rgba(26,48,104,.07);color:var(--navy)"><span style="width:6px;height:6px;border-radius:50%;background:${ta.cor};flex-shrink:0"></span>${ta.nome}</span>`:''}).join('')}</div>
          </td>
          <td><span class="badge ${u.ativo?'badge-green':'badge-gray'}">${u.ativo?'Ativo':'Inativo'}</span></td>
          <td style="white-space:nowrap">
            <div style="display:flex;gap:4px;justify-content:flex-end">
              ${userCan('usuarios_editar') ? `<button title="Editar" onclick="abrirModalUsuario(${u.id})" style="background:none;border:none;cursor:pointer;padding:5px;border-radius:6px;color:var(--sub);display:flex;align-items:center;transition:background .15s,color .15s" onmouseover="this.style.background='var(--surface2)';this.style.color='var(--navy)'" onmouseout="this.style.background='none';this.style.color='var(--sub)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>` : ''}
              ${userCan('usuarios_desativar') ? `<button title="${u.ativo?'Desativar':'Ativar'}" onclick="usrToggleStatus(${u.id})" style="background:none;border:none;cursor:pointer;padding:5px;border-radius:6px;color:${u.ativo?'var(--red)':'var(--green)'};display:flex;align-items:center;transition:background .15s" onmouseover="this.style.background='var(--surface2)'" onmouseout="this.style.background='none'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${u.ativo?'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>':'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'}</svg></button>` : ''}
              ${userCan('usuarios_editar') ? `<button title="Remover" onclick="removerUsuario(${u.id})" style="background:none;border:none;cursor:pointer;padding:5px;border-radius:6px;color:var(--red);display:flex;align-items:center;transition:background .15s" onmouseover="this.style.background='rgba(220,53,69,.08)'" onmouseout="this.style.background='none'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>` : ''}
            </div>
          </td>
        </tr>`
      }).join('')

  // Paginação
  const infoEl = document.getElementById('usr-page-info')
  const btnsEl = document.getElementById('usr-page-btns')
  if (infoEl) {
    const s = total === 0 ? 0 : start + 1
    const e = Math.min(start + _usrPerPage, total)
    infoEl.textContent = total === 0 ? 'Nenhum resultado' : `${s}–${e} de ${total} usuário${total !== 1 ? 's' : ''}`
  }
  if (btnsEl) {
    const btnBase = 'min-width:30px;height:30px;border:1.5px solid var(--border);border-radius:6px;font-family:inherit;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 6px;transition:all .15s'
    let html = `<button onclick="usrGoPage(${_usrPage-1})" ${_usrPage===1?'disabled':''} style="${btnBase};background:var(--white);color:var(--sub);${_usrPage===1?'opacity:.4;cursor:not-allowed':''}">&lt;</button>`
    for (let i = 1; i <= pages; i++) {
      const a = i === _usrPage
      html += `<button onclick="usrGoPage(${i})" style="${btnBase};background:${a?'var(--navy)':'var(--white)'};border-color:${a?'var(--navy)':'var(--border)'};color:${a?'#fff':'var(--sub)'};font-weight:${a?'600':'400'}">${i}</button>`
    }
    html += `<button onclick="usrGoPage(${_usrPage+1})" ${_usrPage===pages?'disabled':''} style="${btnBase};background:var(--white);color:var(--sub);${_usrPage===pages?'opacity:.4;cursor:not-allowed':''}">&gt;</button>`
    btnsEl.innerHTML = html
  }
}

// ── Modal Usuário ──
let editingId = null

function _muTipoChange(resetPerfis) {
  const tipo        = document.getElementById('mu-tipo').value
  const lojaField   = document.getElementById('mu-loja-field')
  const supField    = document.getElementById('mu-sup-lojas-field')

  lojaField.style.display = tipo === 'loja' ? '' : 'none'
  if (tipo === 'loja' && document.getElementById('mu-loja').options.length <= 1) {
    const sel = document.getElementById('mu-loja')
    LOJAS.filter(l => l.ativo).forEach(l => {
      const o = document.createElement('option'); o.value = l.id; o.textContent = l.nome
      sel.appendChild(o)
    })
  }

  supField.style.display = tipo === 'supervisao_regional' ? '' : 'none'
  if (tipo === 'supervisao_regional') {
    const checks = document.getElementById('mu-sup-lojas-checks')
    if (!checks.innerHTML) {
      checks.innerHTML = LOJAS.map(l =>
        `<label style="display:flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;white-space:nowrap">
          <input type="checkbox" value="${l.id}" style="cursor:pointer"> ${l.nome}
        </label>`
      ).join('')
    }
  }

  if (resetPerfis !== false) _preencherTiposAcessoModal([], tipo)
}

function abrirModalUsuario(id) {
  if (id && !userCan('usuarios_editar'))  return
  if (!id && !userCan('usuarios_criar'))  return
  editingId = id || null
  document.getElementById('modalUsuarioTitle').textContent    = id ? 'Editar Usuário' : 'Novo Usuário'
  document.getElementById('modalUsuarioSubtitle').textContent = id ? (USUARIOS.find(x=>x.id===id)?.nome || 'Editar dados') : 'Preencha os dados do novo usuário'
  const u = id ? USUARIOS.find(x => x.id === id) : null
  document.getElementById('mu-nome').value   = u?.nome  || ''
  document.getElementById('mu-email').value  = u?.email || ''
  document.getElementById('mu-tipo').value   = u?.tipo  || 'administrativo'
  document.getElementById('mu-status').value = u ? (u.ativo ? 'ativo' : 'inativo') : 'ativo'
  document.getElementById('mu-senha').value  = ''

  _muTipoChange(false)

  if (u?.lojaId) document.getElementById('mu-loja').value = u.lojaId
  if (u?.tipo === 'supervisao_regional') {
    const ids = u.lojasIds || []
    document.querySelectorAll('#mu-sup-lojas-checks input[type=checkbox]')
      .forEach(cb => { cb.checked = ids.includes(parseInt(cb.value)) })
  }

  _preencherTiposAcessoModal(u?.tiposAcesso || [], u?.tipo || 'administrativo')
  document.getElementById('modalUsuario').classList.add('open')
}

function fecharModal(id) { document.getElementById(id).classList.remove('open') }

function salvarUsuario() {
  if (!editingId && !userCan('usuarios_criar')) return
  if (editingId  && !userCan('usuarios_editar')) return
  const nome  = document.getElementById('mu-nome').value.trim()
  const email = document.getElementById('mu-email').value.trim()
  const tipo  = document.getElementById('mu-tipo').value
  const ativo = document.getElementById('mu-status').value === 'ativo'
  const senha = document.getElementById('mu-senha').value.trim()
  if (!nome || !email) { toast('Preencha nome e e-mail.'); return }

  let lojaId = null, lojasIds = [], lojaNome = null
  if (tipo === 'loja') {
    const lojaVal = parseInt(document.getElementById('mu-loja').value)
    if (!lojaVal) { toast('Selecione a loja.'); return }
    lojaId   = lojaVal
    lojasIds = [lojaVal]
    lojaNome = LOJAS.find(l => l.id === lojaVal)?.nome || null
  }
  if (tipo === 'supervisao_regional') {
    lojasIds = [...document.querySelectorAll('#mu-sup-lojas-checks input:checked')]
      .map(cb => parseInt(cb.value))
  }

  const tiposAcesso = [...document.querySelectorAll('#mu-tipos-acesso-checkboxes input')]
    .filter(cb => cb.checked || cb.disabled)
    .map(cb => parseInt(cb.value))
  const cargo = CARGO_LABEL[tipo] || tipo
  const nivel = NIVEL_MAP[tipo]   || 3
  const dados = { nome, email, tipo, cargo, nivel, ativo, lojaId, lojasIds, lojaNome, tiposAcesso }
  if (senha) dados.senha = senha

  if (editingId) {
    Object.assign(USUARIOS.find(u => u.id === editingId), dados)
    registrarLog('Usuário editado')
    toast('Usuário atualizado!')
  } else {
    USUARIOS.push({ id: Date.now(), ...dados })
    registrarLog('Usuário adicionado')
    toast('Usuário adicionado!')
  }
  _usrSalvar()
  fecharModal('modalUsuario')
  renderUsuarios()
}

function removerUsuario(id) {
  if (!userCan('usuarios_editar')) return
  if (!confirm('Remover este usuário?')) return
  USUARIOS = USUARIOS.filter(u => u.id !== id)
  _usrSalvar()
  registrarLog('Usuário removido')
  renderUsuarios()
  toast('Usuário removido.')
}
