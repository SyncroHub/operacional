// ── Vendas Resumo ──
// Dependências: state.js, vendedor.js (calcVendedor), config.js

function calcLoja() {
  const {inicio, fim} = S.cfg
  const rows = S.loja.filter(x => (!inicio||x.data>=inicio) && (!fim||x.data<=fim))
  return { venda: rows.reduce((s,x)=>s+(x.venda||0),0), ecom: rows.reduce((s,x)=>s+(x.ecommerce||0),0), rows }
}

function getVendasMes(vid) {
  const {inicio, fim} = S.cfg
  return Object.entries(S.vendas)
    .filter(([k]) => k.startsWith(vid+'_'))
    .map(([k,v]) => ({ ...v, data: k.split('_')[1] }))
    .filter(x => (!inicio||x.data>=inicio) && (!fim||x.data<=fim))
}

function renderResumo() {
  const cfg  = S.cfg
  const meta = cfg.meta||0
  const loja = calcLoja()

  setText('r-periodo', fmtDate(cfg.inicio)+' — '+fmtDate(cfg.fim))
  setText('r-meta',    BRL(meta))
  setText('r-meta-sub',BRL(cfg.anoAnt))

  let totVenda=0, totAtend=0, totPecas=0
  S.vendedores.forEach(v=>{
    const d=calcVendedor(v.id)
    if(!d) return
    totVenda+=d.totVenda; totAtend+=d.totAtend; totPecas+=d.totPecas
  })

  const realizado = totVenda + loja.ecom
  const pct = meta>0 ? clamp((realizado/meta)*100,0,200) : 0
  setText('r-realizado', BRL(realizado))

  // bruto / devolução / saldo
  let totBruto = 0, totDevolucao = 0
  S.vendedores.forEach(v => {
    const rows = FISFL_DATA[v.id] || []
    totBruto     += rows.filter(r => r.vl > 0).reduce((s, r) => s + r.vl, 0)
    totDevolucao += rows.filter(r => r.vl < 0).reduce((s, r) => s + Math.abs(r.vl), 0)
  })
  const totSaldo = totBruto - totDevolucao
  setText('r-bruto',     BRL(totBruto))
  setText('r-devolucao', totDevolucao > 0 ? '− ' + BRL(totDevolucao) : '—')
  setText('r-saldo',     BRL(totSaldo))

  setText('r-prog-pct',   R(pct,1)+'%')
  setText('r-prog-label', BRL(realizado)+' / '+BRL(meta))
  const fill = document.getElementById('r-prog-fill')
  if(fill) { fill.style.width=clamp(pct,0,100)+'%'; fill.className='prog-fill '+progColor(pct) }

  setText('r-atend', R(totAtend))
  const tm = totAtend>0 ? BRL(totVenda/totAtend) : '—'
  const pa = totAtend>0 ? R(totPecas/totAtend,1) : '—'
  setText('r-tm', tm)
  setText('r-pa', pa)
  setText('r-ecommerce', BRL(loja.ecom))
  setText('r-ano-ant',   BRL(cfg.anoAnt))

  // Tipos de venda
  const tiposVenda = {
    1: { loja: 18420.50, omni: 4310.00, lalamove: 1890.40 },
    2: { loja:  9870.00, omni: 2150.00, lalamove:  730.90 },
    3: { loja: 11340.80, omni: 3480.00, lalamove: 1020.00 },
    4: { loja:  7650.00, omni: 1890.50, lalamove:  540.00 },
    5: { loja: 14920.00, omni: 5210.00, lalamove: 2340.60 },
    6: { loja:  8430.00, omni: 2670.00, lalamove:  980.00 },
  }
  let totTipoLoja = 0, totTipoOmni = 0, totTipoLalamove = 0
  S.vendedores.forEach(v => {
    const tv = tiposVenda[v.id] || {}
    totTipoLoja     += tv.loja     || 0
    totTipoOmni     += tv.omni     || 0
    totTipoLalamove += tv.lalamove || 0
  })
  setText('r-tipos-loja',     totTipoLoja     ? BRL(totTipoLoja)     : '—')
  setText('r-tipos-omni',     totTipoOmni     ? BRL(totTipoOmni)     : '—')
  setText('r-tipos-lalamove', totTipoLalamove ? BRL(totTipoLalamove) : '—')

  // Indicadores gerais
  const todasRows = S.vendedores.flatMap(v => FISFL_DATA[v.id] || [])
  const vendas    = todasRows.filter(r => r.vl > 0)
  const qtdVendas   = vendas.length
  const totalBruto  = vendas.reduce((s, r) => s + r.vl, 0)
  const qtdClientes = new Set(vendas.map(r => r.cod)).size
  const tmVendas    = qtdVendas   > 0 ? totalBruto / qtdVendas   : 0
  const tmCliente   = qtdClientes > 0 ? totalBruto / qtdClientes : 0
  setText('r-ind-tm-vendas',   tmVendas   > 0 ? BRL(tmVendas)   : '—')
  setText('r-ind-tm-cliente',  tmCliente  > 0 ? BRL(tmCliente)  : '—')
  setText('r-ind-qtd-vendas',  qtdVendas  > 0 ? qtdVendas       : '—')
  setText('r-ind-qtd-clientes',qtdClientes> 0 ? qtdClientes     : '—')

  // Atingimento por vendedor
  let html = ''
  S.vendedores.forEach(v => {
    const d = calcVendedor(v.id)
    if (!d) return
    const p = clamp(d.pct,0,100)
    html += `<div class="ind-row">
      <div class="ind-label">${v.nome.split(' ')[0]}</div>
      <div class="ind-bar"><div class="ind-fill ${progColor(d.pct)}" style="width:${p}%"></div></div>
      <div class="ind-vals">${R(d.pct,1)}%</div>
    </div>`
  })
  setHTML('r-atingimento-wrap', html||'<p style="color:var(--sub);font-size:13px">Nenhum vendedor.</p>')

  // Resumo diário
  const _hoje = new Date()
  setText('dash-ating-dia',  _hoje.toLocaleDateString('pt-BR', { weekday: 'long' }))
  setText('dash-ating-data', _hoje.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }))

  const MK_RD = {
    somaAtend: 312, somaItens: 748, vendaPassado: 98500,
    totalDiaAnt: 87340.50, vendaLoja: 71630.20, ecommerce: 4280.00,
    crescimento: +21.8, pctMeta: 63.3, pctDezena: 71.5,
    paMes: 2.4, tktMedio: 892.50, atendimentos: 312, convertidos: 68.3
  }
  const _use = (real, mock) => real > 0 ? real : mock

  setText('rd-soma-atend',    _use(totAtend, MK_RD.somaAtend))
  setText('rd-soma-itens',    _use(totPecas, MK_RD.somaItens))
  setText('rd-meta-mes',      BRL(meta))
  setText('rd-venda-passado', BRL(_use(cfg.anoAnt, MK_RD.vendaPassado)))

  const ontem = new Date(_hoje); ontem.setDate(ontem.getDate() - 1)
  const ontemISO = ontem.toISOString().split('T')[0]
  const todasVendasAteOntem = S.vendedores.flatMap(v => (FISFL_DATA[v.id]||[]).filter(r => r.vl > 0 && r.dt <= ontemISO))
  const totalAteOntem = todasVendasAteOntem.reduce((s, r) => s + r.vl, 0)
  setText('rd-total-dia-ant', BRL(_use(totalAteOntem, MK_RD.totalDiaAnt)))
  setText('rd-venda-loja',    BRL(_use(totVenda,   MK_RD.vendaLoja)))
  setText('rd-ecommerce',     BRL(_use(loja.ecom,  MK_RD.ecommerce)))

  const anoAntVal   = cfg.anoAnt || MK_RD.vendaPassado
  const crescimento = ((realizado || MK_RD.vendaLoja) - anoAntVal) / anoAntVal * 100
  setText('rd-crescimento', (crescimento >= 0 ? '+' : '') + R(crescimento, 1) + '%')
  setText('rd-pct-meta',    R(_use(pct, MK_RD.pctMeta), 1) + '%')

  const dzAtual   = S.dezenas.find(d => d.meta > 0) || null
  const pctDezena = dzAtual ? clamp((totVenda / dzAtual.meta) * 100, 0, 200) : MK_RD.pctDezena
  setText('rd-pct-dezena', R(pctDezena, 1) + '%')
  setText('rd-pa-mes',      totAtend > 0 ? pa : R(MK_RD.paMes, 1))
  setText('rd-tkt-medio',   totAtend > 0 ? tm : BRL(MK_RD.tktMedio))
  setText('rd-atendimentos', _use(totAtend, MK_RD.atendimentos))

  const totalNFs = todasRows.filter(r => r.vl > 0).length
  const pctConv  = totAtend > 0 ? clamp((totalNFs / totAtend) * 100, 0, 100) : MK_RD.convertidos
  setText('rd-convertidos', R(pctConv, 1) + '%')

  const dias      = cfg.dias||30
  const diasTrab  = [...new Set(S.vendedores.flatMap(v => getVendasMes(v.id).map(x=>x.data)))].length
  const mediaDia  = diasTrab>0 ? realizado/diasTrab : 0
  setText('r-dias-uteis',    dias)
  setText('r-dias-restantes',Math.max(0,dias-diasTrab))
  setText('r-media-dia',     BRL(mediaDia))

  // Tabela vendedores
  setText('r-vend-count', S.vendedores.length+' vendedor'+(S.vendedores.length===1?'':'es'))
  let trows = ''
  S.vendedores.forEach(v => {
    const d = calcVendedor(v.id)
    if (!d) return
    const p = d.pct
    const badge = `<span class="badge ${progBadge(p)}">${R(p,1)}%</span>`
    trows += `<tr>
      <td><span style="font-weight:600">${v.nome}</span><br><span style="font-size:11px;color:var(--sub)">${v.cond||''}</span></td>
      <td class="num">${BRL(d.meta)}</td>
      <td class="num">${BRL(d.totVenda)}</td>
      <td>${badge}</td>
      <td class="num">${R(d.totAtend)}</td>
      <td class="num">${R(d.pa,1)}</td>
      <td class="num">${BRL(d.tm)}</td>
      <td class="num">${R(d.pares,1)}</td>
      <td><button class="btn btn-ghost btn-xs" onclick="goto('vendedor',${v.id})">Ver</button></td>
    </tr>`
  })
  setHTML('r-vend-table', trows||'<tr><td colspan="9" style="color:var(--sub);text-align:center">Nenhum vendedor cadastrado.</td></tr>')

  // Ranking vendedor
  const rankingVend = S.vendedores.map(v => {
    const mk = { 1:21480, 2:11250, 3:15840, 4:10080, 5:22370, 6:9110 }
    const d  = calcVendedor(v.id)
    return { nome: v.nome, venda: (d?.totVenda > 0 ? d.totVenda : mk[v.id]) || 0, pct: d?.pct || 0 }
  }).sort((a, b) => b.venda - a.venda)
  setHTML('dash-pgto-wrap',
    `<div class="table-wrap">
      <table class="tbl">
        <thead><tr><th style="width:28px;text-align:center">#</th><th>Vendedor</th><th class="num">Vl. Vendido</th><th class="num">Ating. %</th></tr></thead>
        <tbody>${rankingVend.map((v, i) => `<tr>
          <td style="text-align:center;font-weight:700;color:${i===0?'#f59e0b':i===1?'#6c757d':i===2?'#cd7f32':'var(--sub)'};font-size:13px">${i+1}</td>
          <td style="font-size:12px;font-weight:${i<3?'600':'400'}">${v.nome}</td>
          <td class="num" style="font-size:12px;font-weight:600;color:var(--navy)">${BRL(v.venda)}</td>
          <td class="num"><span class="badge ${progBadge(v.pct)}">${R(v.pct,1)}%</span></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`
  )

  // Comparativo ano anterior
  const anoAnt   = cfg.anoAnt || 0
  const variacao = anoAnt > 0 ? ((realizado - anoAnt) / anoAnt) * 100 : null
  const varSinal = variacao !== null ? (variacao >= 0 ? '+' : '') : ''
  const varCor   = variacao === null ? 'var(--sub)' : variacao >= 0 ? '#1a9460' : '#842029'
  const compVarEl = document.getElementById('r-comp-var')
  const compSubEl = document.getElementById('r-comp-sub')
  if (compVarEl) { compVarEl.textContent = variacao !== null ? varSinal+R(variacao,1)+'%' : '—'; compVarEl.style.color = varCor }
  if (compSubEl) compSubEl.textContent = anoAnt > 0 ? `Atual: ${BRL(realizado)} · Ant: ${BRL(anoAnt)}` : 'Configure o ano anterior em Config.'

  renderHistoricoLoja()
}

let _histPage = 1, _histPer = 25

function renderHistoricoLoja(keepPage) {
  if (!keepPage) _histPage = 1
  const {inicio, fim} = S.cfg
  const all = S.loja.filter(x=>(!inicio||x.data>=inicio)&&(!fim||x.data<=fim))
    .sort((a,b)=>b.data.localeCompare(a.data))
  const total = all.length
  const start = (_histPage - 1) * _histPer
  const rows  = all.slice(start, start + _histPer)
  const html  = rows.map(r=>`<tr>
    <td>${fmtDate(r.data)}</td>
    <td class="num">${BRL(r.venda)}</td>
    <td class="num" style="color:var(--sub)">${BRL(r.ecommerce)}</td>
    <td><button class="btn btn-danger btn-xs" onclick="deleteLancamentoLoja('${r.data}')">Excluir</button></td>
  </tr>`).join('')
  setHTML('r-historico-table', html||'<tr><td colspan="4" style="color:var(--sub);text-align:center">Nenhum lançamento.</td></tr>')
  setHTML('r-historico-pager', paginator({ total, page: _histPage, perPage: _histPer, goFn: 'histGoPage', perFn: 'histSetPer' }))
}

function histGoPage(p)  { _histPage = p; renderHistoricoLoja(true) }
function histSetPer(n)  { _histPer = n; _histPage = 1; renderHistoricoLoja(true) }

function deleteLancamentoLoja(data) {
  if (!confirm('Excluir lançamento de '+fmtDate(data)+'?')) return
  S.loja = S.loja.filter(x=>x.data!==data)
  save(KEYS.loja, S.loja)
  renderHistoricoLoja()
  renderResumo()
  toast('Lançamento excluído.')
}
