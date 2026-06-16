// ── Vendas Análise & Previsibilidade ──
// Dependências: state.js, resumo.js (calcLoja, getVendasMes)

function renderPrevisibilidade() {
  const cfg = S.cfg
  const meta = cfg.meta||0
  const loja = calcLoja()
  const ind  = S.ind

  let totVenda=0, totAtend=0, totPecas=0
  let prods = { pares:0, meias:0, cintos:0, bonton:0, carteiras:0, pastas:0, outros:0 }
  S.vendedores.forEach(v=>{
    const d=calcVendedor(v.id)
    if(!d) return
    totVenda+=d.totVenda; totAtend+=d.totAtend; totPecas+=d.totPecas
    Object.keys(prods).forEach(k=>prods[k]+=d[k]||0)
  })
  const realizado = totVenda + loja.ecom

  const diasTotal = cfg.dias||30
  const diasTrab  = [...new Set(S.vendedores.flatMap(v=>getVendasMes(v.id).map(x=>x.data)))].length
  const diasRest  = Math.max(0, diasTotal - diasTrab)
  const mediaDia  = diasTrab>0 ? realizado/diasTrab : 0
  const proj      = realizado + mediaDia * diasRest
  const gap       = Math.max(0, meta - realizado)
  const diaNec    = diasRest>0 ? gap/diasRest : 0
  const nVend     = S.vendedores.length

  const atendMes     = ind.tm>0 ? meta/ind.tm : 0
  const atendFaltam  = Math.max(0, atendMes - totAtend)
  const atendDiaNec  = diasRest>0 ? atendFaltam/diasRest : 0

  const semDados = meta === 0 && realizado === 0
  const MK = {
    meta: 120000, realizado: 90130, proj: 149820, diasTrab: 18, diasRest: 12,
    mediaDia: 5007, gap: 29870, diaNec: 2489, diaNecVend: 415,
    totAtend: 352, atendMes: 380, atendFaltam: 28, atendDiaNec: 2.3,
    pa: 2.4, tm: 798,
    prods: { pares:214, meias:187, cintos:96, bonton:142, carteiras:63, pastas:29, outros:46 },
    ind:   { pa:2.5, tm:800, pares:0.60, meias:0.52, cintos:0.26, bonton:0.40, carteiras:0.18, pastas:0.08, outros:0.13 },
    dezenas: [
      { dezena:1, meta:40000, venda:38420, venda_ano_ant:35000 },
      { dezena:2, meta:40000, venda:34210, venda_ano_ant:32000 },
      { dezena:3, meta:40000, venda:17500, venda_ano_ant:28000 },
    ]
  }
  const use = (real, mock) => (semDados || real === 0) && mock !== undefined ? mock : real

  const _meta       = use(meta,       MK.meta)
  const _realizado  = use(realizado,  MK.realizado)
  const _proj       = use(proj,       MK.proj)
  const _diasTrab   = use(diasTrab,   MK.diasTrab)
  const _diasRest   = use(diasRest,   MK.diasRest)
  const _gap        = use(gap,        MK.gap)
  const _diaNec     = use(diaNec,     MK.diaNec)
  const _totAtend   = use(totAtend,   MK.totAtend)
  const _atendMes   = use(atendMes,   MK.atendMes)
  const _atendFaltam= use(atendFaltam,MK.atendFaltam)
  const _atendDiaNec= use(atendDiaNec,MK.atendDiaNec)
  const _nVend      = nVend > 0 ? nVend : 6
  const _diaNecVend = _nVend > 0 ? _diaNec / _nVend : 0
  const _prods      = semDados ? MK.prods : prods
  const _ind        = {
    pa: use(ind.pa,ind.pa||MK.ind.pa), tm: use(ind.tm,ind.tm||MK.ind.tm),
    pares: use(ind.pares,ind.pares||MK.ind.pares), meias: use(ind.meias,ind.meias||MK.ind.meias),
    cintos: use(ind.cintos,ind.cintos||MK.ind.cintos), bonton: use(ind.bonton,ind.bonton||MK.ind.bonton),
    carteiras: use(ind.carteiras,ind.carteiras||MK.ind.carteiras), pastas: use(ind.pastas,ind.pastas||MK.ind.pastas),
    outros: use(ind.outros,ind.outros||MK.ind.outros)
  }
  const dezTemDados = S.dezenas.some(d => (d.meta || 0) > 0)
  const _dezenas    = dezTemDados ? S.dezenas : MK.dezenas

  const pctProj = _meta>0 ? clamp((_proj/_meta)*100, 0, 200) : 0
  setText('p-proj', BRL(_proj))
  setText('p-proj-pct', R(pctProj,1)+'% da meta')
  setText('p-proj-real', 'Realizado: '+BRL(_realizado))
  const projFill = document.getElementById('p-proj-fill')
  if (projFill) { projFill.style.width=clamp(pctProj,0,100)+'%'; projFill.className='prog-fill '+progColor(pctProj) }

  setText('p-dia', BRL(_diaNec))
  setText('p-dia-sub', _diasRest+' dias restantes · '+BRL(_diaNecVend)+'/vendedor/dia')

  setText('p-atend', R(_totAtend))
  setText('p-atend-sub', 'Meta mês: '+R(_atendMes,1)+' · Faltam: '+R(_atendFaltam,1))

  if (_gap > 0) {
    setText('p-gap', BRL(_gap))
    setText('p-gap-sub', _diasRest+' dias restantes · Previsão: '+BRL(mediaDia*_diasRest))
  } else {
    setText('p-gap', '✓ Atingido')
    setText('p-gap-sub', '+'+BRL(Math.abs(_meta-_realizado))+' acima da meta')
  }

  setText('p-dias-trab', _diasTrab)
  setText('p-dias-rest-sub', _diasRest+' dias restantes')
  setText('p-atend-mes', R(_atendMes,1))
  setText('p-atend-mes-sub', _ind.tm>0 ? 'Base: TM '+BRL(_ind.tm) : '')
  setText('p-atend-faltam', R(_atendFaltam,1))
  setText('p-atend-dia', R(_atendDiaNec,1))
  setText('p-atend-dia-sub', _nVend>0 ? R(_atendDiaNec/_nVend,1)+' por vendedor' : '')

  function indRow(lbl, val, metaRef, unit='', d=1, totalMes=null, totalVendido=null) {
    const p = metaRef>0 ? clamp((val/metaRef)*100, 0, 100) : 0
    const faltamHtml = (totalMes!==null && totalVendido!==null)
      ? `<div style="font-size:10px;color:var(--sub);margin-top:1px;text-align:right">Total mês: ${R(totalMes,d)}${unit} · Vendido: ${R(totalVendido,d)}${unit} · Faltam: ${R(Math.max(0,totalMes-totalVendido),d)}${unit}</div>`
      : ''
    return `<div class="ind-row">
      <div class="ind-label">${lbl}</div>
      <div class="ind-bar"><div class="ind-fill ${progColor(p)}" style="width:${p}%"></div></div>
      <div class="ind-vals">${R(val,d)}${unit} / ${R(metaRef,d)}${unit}</div>
    </div>${faltamHtml}`
  }
  const A = _totAtend
  let iHtml = indRow('PA', _ind.pa>0?totPecas/totAtend||0:0, _ind.pa, '', 2)
    + indRow('TM', totAtend>0?totVenda/totAtend:0, _ind.tm, '', 0)
    + indRow('Pares',     A>0?_prods.pares/A:0,     _ind.pares,     '', 2)
    + indRow('Meias',     A>0?_prods.meias/A:0,     _ind.meias,     '', 2)
    + indRow('Cintos',    A>0?_prods.cintos/A:0,    _ind.cintos,    '', 2)
    + indRow('Bon Ton',   A>0?_prods.bonton/A:0,    _ind.bonton,    '', 2)
    + indRow('Carteiras', A>0?_prods.carteiras/A:0, _ind.carteiras, '', 2)
    + indRow('Pastas',    A>0?_prods.pastas/A:0,    _ind.pastas,    '', 2)
    + indRow('Outros',    A>0?_prods.outros/A:0,    _ind.outros,    '', 2)
  setHTML('p-indicadores', iHtml)

  let dzHtml = _dezenas.map(d=>{
    const p = d.meta>0 ? clamp(((d.venda||0)/d.meta)*100, 0, 100) : 0
    const vaa = d.venda_ano_ant||0
    const vsAnt = vaa>0 ? (((d.venda||0)/vaa-1)*100).toFixed(1)+'%' : null
    return `<div style="margin-bottom:.875rem">
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;margin-bottom:4px">
        <span style="font-weight:600">${d.dezena}ª Dezena</span>
        <span class="badge ${progBadge(p)}">${R(p,1)}%</span>
      </div>
      <div class="prog-track"><div class="prog-fill ${progColor(p)}" style="width:${p}%"></div></div>
      <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--sub);margin-top:3px">
        <span>Meta: ${BRL(d.meta)}</span>
        <span>Real: ${BRL(d.venda||0)}</span>
      </div>
      ${vsAnt!==null?`<div style="font-size:10px;color:var(--sub);margin-top:2px;text-align:right">vs ano ant.: ${vsAnt}</div>`:''}
    </div>`
  }).join('')
  setHTML('p-dezenas-wrap', dzHtml||'<p style="font-size:12px;color:var(--sub)">Configure as dezenas em Dados Gerais → Dezenas.</p>')
}

function analiseTabReset2() {
  // alias se necessário — já definido em router.js como analiseTabReset
}
