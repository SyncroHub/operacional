// ── Vendas Config ──
// Dependências: state.js

function renderConfig() {
  const c = S.cfg
  const i = S.ind
  setVal('cfg-cod-emp', c.codEmp||''); setVal('cfg-nome', c.nome); setVal('cfg-razao-social', c.razaoSocial||'')
  setVal('cfg-cnpj', c.cnpj||''); setVal('cfg-status', c.status||'Ativo')
  setVal('cfg-email', c.email||''); setVal('cfg-telefone', c.telefone||'')
  setVal('cfg-cep', c.cep||''); setVal('cfg-logradouro', c.logradouro||''); setVal('cfg-numero', c.numero||'')
  setVal('cfg-complemento', c.complemento||''); setVal('cfg-bairro', c.bairro||''); setVal('cfg-cidade', c.cidade||''); setVal('cfg-uf', c.uf||'')
  setVal('cfg-meta', c.meta); setVal('cfg-ano-ant', c.anoAnt)
  setVal('cfg-dias', c.dias); setVal('cfg-inicio', c.inicio); setVal('cfg-fim', c.fim)
  setVal('ind-pa', i.pa); setVal('ind-tm', i.tm); setVal('ind-pares', i.pares)
  setVal('ind-meias', i.meias); setVal('ind-cintos', i.cintos); setVal('ind-bonton', i.bonton)
  setVal('ind-carteiras', i.carteiras); setVal('ind-pastas', i.pastas); setVal('ind-outros', i.outros)
  renderMetasVendedores()
  const firstTab = document.querySelector('#cfgTabs .tab')
  if (firstTab) cfgTab('loja', firstTab)
}

function renderMetasVendedores() {
  const html = S.vendedores.map(v => {
    const statusBadge = v.ativo
      ? `<span class="badge badge-green" style="font-size:10px">Ativo</span>`
      : `<span class="badge badge-gray" style="font-size:10px">Inativo</span>`
    return `
      <div style="display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:.75rem;padding:.625rem 0;border-bottom:1px solid var(--border)">
        <div>
          <span style="font-size:13px;font-weight:600;color:var(--text)">${v.nome}</span>
          <span style="font-size:11px;color:var(--sub);margin-left:6px">${v.cargo||v.cond||''}</span>
        </div>
        <div>${statusBadge}</div>
        <div style="font-size:13px;font-weight:600;color:var(--navy);white-space:nowrap">${v.meta > 0 ? BRL(v.meta) : '—'}</div>
      </div>`
  }).join('')
  setHTML('cfg-metas-vend-wrap', html || '<p style="color:var(--sub);font-size:13px">Nenhum vendedor cadastrado.</p>')
}

function salvarConfig() {
  S.cfg = {
    codEmp: getVal('cfg-cod-emp'), nome: getVal('cfg-nome'), razaoSocial: getVal('cfg-razao-social'),
    cnpj: getVal('cfg-cnpj'), status: getVal('cfg-status'),
    email: getVal('cfg-email'), telefone: getVal('cfg-telefone'),
    cep: getVal('cfg-cep'), logradouro: getVal('cfg-logradouro'), numero: getVal('cfg-numero'),
    complemento: getVal('cfg-complemento'), bairro: getVal('cfg-bairro'), cidade: getVal('cfg-cidade'), uf: getVal('cfg-uf'),
    meta: parseFloat(getVal('cfg-meta'))||0, anoAnt: parseFloat(getVal('cfg-ano-ant'))||0,
    dias: parseInt(getVal('cfg-dias'))||30, inicio: getVal('cfg-inicio'), fim: getVal('cfg-fim')
  }
  save(KEYS.cfg, S.cfg)
  if (S.cfg.nome) {
    sessionStorage.setItem('pvd_loja', S.cfg.nome)
    localStorage.setItem('pvd_loja', S.cfg.nome)
  }
  updateStoreUI()
  toast('Configuração salva!')
}

function salvarIndicadores() {
  const p = k => parseFloat(getVal('ind-'+k))||0
  S.ind = { pa:p('pa'), tm:p('tm'), pares:p('pares'), meias:p('meias'), cintos:p('cintos'), bonton:p('bonton'), carteiras:p('carteiras'), pastas:p('pastas'), outros:p('outros') }
  save(KEYS.ind, S.ind)
  toast('Indicadores salvos!')
}

function checkMetaAlterada(vid, val) {
  const v = S.vendedores.find(x => x.id === vid)
  if (!v) return
  const tag = document.getElementById('mv-meta-tag-'+vid)
  if (tag) tag.style.display = parseFloat(val) !== v.meta ? '' : 'none'
}

function salvarMetasVendedores() {
  S.vendedores.forEach(v => {
    const val = parseFloat(document.getElementById('mv-meta-'+v.id)?.value) || 0
    v.meta = val
    const tag = document.getElementById('mv-meta-tag-'+v.id)
    if (tag) tag.style.display = 'none'
  })
  save(KEYS.vendedores, S.vendedores)
  renderMetasVendedores()
  toast('Metas dos vendedores salvas!')
}

function renderVendedoresList() {
  let html = S.vendedores.map(v=>`<tr>
    <td style="font-weight:600">${v.nome}</td>
    <td>${v.cond||'—'}</td>
    <td class="num">${BRL(v.meta)}</td>
    <td class="num">${BRL(v.cota1)}</td>
    <td class="num">${BRL(v.cota2)}</td>
    <td class="num">${BRL(v.cota3)}</td>
    <td class="num">${v.dias||0}</td>
    <td style="display:flex;gap:6px">
      <button class="btn btn-ghost btn-xs" onclick="abrirModalVendedor(${v.id})">Editar</button>
      <button class="btn btn-danger btn-xs" onclick="removerVendedor(${v.id})">Remover</button>
    </td>
  </tr>`).join('')
  setHTML('cfg-vend-table', html||'<tr><td colspan="8" style="color:var(--sub);text-align:center">Nenhum vendedor cadastrado.</td></tr>')
}

function abrirModalVendedor(id) {
  document.getElementById('mvTitle').textContent = id ? 'Editar Vendedor' : 'Novo Vendedor'
  setVal('mv-id', id||'')
  if (id) {
    const v = S.vendedores.find(x=>x.id===id)
    if (v) {
      setVal('mv-nome', v.nome); setVal('mv-cond', v.cond)
      setVal('mv-meta', v.meta); setVal('mv-dias', v.dias)
      setVal('mv-cota1', v.cota1); setVal('mv-cota2', v.cota2); setVal('mv-cota3', v.cota3)
    }
  } else {
    ['mv-nome','mv-meta','mv-dias','mv-cota1','mv-cota2','mv-cota3'].forEach(id=>setVal(id,''))
    setVal('mv-cond','CLT')
  }
  document.getElementById('modalVendedor').classList.add('open')
}

function salvarVendedor() {
  const id = parseInt(getVal('mv-id'))||null
  const v = {
    nome: getVal('mv-nome'), cond: getVal('mv-cond'),
    dias: parseInt(getVal('mv-dias'))||0, meta: parseFloat(getVal('mv-meta'))||0,
    cota1: parseFloat(getVal('mv-cota1'))||0, cota2: parseFloat(getVal('mv-cota2'))||0,
    cota3: parseFloat(getVal('mv-cota3'))||0
  }
  if (!v.nome.trim()) { toast('Nome obrigatório'); return }
  if (id) {
    const idx = S.vendedores.findIndex(x=>x.id===id)
    if (idx>=0) S.vendedores[idx] = { ...S.vendedores[idx], ...v }
  } else {
    const newId = S.vendedores.length ? Math.max(...S.vendedores.map(x=>x.id))+1 : 1
    S.vendedores.push({ id:newId, ...v })
  }
  save(KEYS.vendedores, S.vendedores)
  fecharModal('modalVendedor')
  renderVendedoresList()
  toast(id ? 'Vendedor atualizado!' : 'Vendedor adicionado!')
}

function removerVendedor(id) {
  const v = S.vendedores.find(x=>x.id===id)
  if (!confirm(`Remover "${v?.nome}"? Todos os lançamentos serão mantidos.`)) return
  S.vendedores = S.vendedores.filter(x=>x.id!==id)
  save(KEYS.vendedores, S.vendedores)
  renderVendedoresList()
  toast('Vendedor removido.')
}

function fecharModal(id) {
  document.getElementById(id)?.classList.remove('open')
}
