// ── Vendas Vendedor ──
// Dependências: state.js, resumo.js (getVendasMes)

function calcVendedor(vid) {
  const v = S.vendedores.find(x=>x.id===vid)
  if (!v) return null
  const vendas    = getVendasMes(vid)
  const totVenda  = vendas.reduce((s,x)=>s+(x.venda||0), 0)
  const totAtend  = vendas.reduce((s,x)=>s+(x.atend||0), 0)
  const totPecas  = vendas.reduce((s,x)=>s+(x.pecas||0), 0)
  const pares     = vendas.reduce((s,x)=>s+(x.pares||0), 0)
  const meias     = vendas.reduce((s,x)=>s+(x.meias||0), 0)
  const cintos    = vendas.reduce((s,x)=>s+(x.cintos||0), 0)
  const bonton    = vendas.reduce((s,x)=>s+(x.bonton||0), 0)
  const carteiras = vendas.reduce((s,x)=>s+(x.carteiras||0), 0)
  const pastas    = vendas.reduce((s,x)=>s+(x.pastas||0), 0)
  const outros    = vendas.reduce((s,x)=>s+(x.outros||0), 0)
  const dias      = S.cfg.dias||30
  const diasTrab  = vendas.length
  const diasRest  = Math.max(0, (v.dias||dias) - diasTrab)
  const meta      = v.meta||0
  const pct       = meta>0 ? (totVenda/meta)*100 : 0
  const mediaDia  = diasTrab>0 ? totVenda/diasTrab : 0
  const proj      = totVenda + mediaDia*diasRest
  const pa        = totAtend>0 ? totPecas/totAtend : 0
  const tm        = totAtend>0 ? totVenda/totAtend : 0
  return { totVenda, totAtend, totPecas, pares, meias, cintos, bonton, carteiras, pastas, outros, meta, pct, mediaDia, proj, pa, tm, diasTrab, diasRest, vendas }
}

function renderVendedor(vid) {
  const v = S.vendedores.find(x=>x.id===vid)
  if (!v) return
  const d = calcVendedor(vid)
  if (!d) return

  setText('v-nome', v.nome)
  setText('v-meta-sub', 'Meta: '+BRL(v.meta)+' · '+v.cond)
  setText('v-bruto', '—'); setText('v-devolucao', '—'); setText('v-saldo', '—')

  const tiposVenda = {
    1: { loja: 18420.50, omni: 4310.00, lalamove: 1890.40 },
    2: { loja:  9870.00, omni: 2150.00, lalamove:  730.90 },
    3: { loja: 11340.80, omni: 3480.00, lalamove: 1020.00 },
    4: { loja:  7650.00, omni: 1890.50, lalamove:  540.00 },
    5: { loja: 14920.00, omni: 5210.00, lalamove: 2340.60 },
    6: { loja:  8430.00, omni: 2670.00, lalamove:  980.00 },
  }
  const tv = tiposVenda[vid] || {}
  setText('v-venda-loja',     tv.loja     ? BRL(tv.loja)     : '—')
  setText('v-venda-omni',     tv.omni     ? BRL(tv.omni)     : '—')
  setText('v-venda-lalamove', tv.lalamove ? BRL(tv.lalamove) : '—')

  const mockInd = {
    1: { atend: 87, pecas: 214, pa: 2.5, tm: 892.40 },
    2: { atend: 43, pecas:  98, pa: 2.3, tm: 641.20 },
    3: { atend: 61, pecas: 142, pa: 2.3, tm: 748.80 },
    4: { atend: 38, pecas:  79, pa: 2.1, tm: 534.60 },
    5: { atend: 74, pecas: 189, pa: 2.6, tm: 980.00 },
    6: { atend: 49, pecas: 108, pa: 2.2, tm: 612.30 },
  }
  const mi   = mockInd[vid] || {}
  const atend = d.totAtend > 0 ? d.totAtend : (mi.atend || 0)
  const pecas = d.totPecas > 0 ? d.totPecas : (mi.pecas || 0)
  const pa    = d.pa  > 0 ? d.pa  : (mi.pa  || 0)
  const tm    = d.tm  > 0 ? d.tm  : (mi.tm  || 0)
  setText('v-atend', R(atend))
  setText('v-pecas', R(pecas))
  setText('v-pa', pa > 0 ? R(pa, 1) : '—')
  setText('v-tm', tm > 0 ? BRL(tm)  : '—')

  const mockMeta = {
    1: { meta: 24000, venda: 21480 },
    2: { meta: 20000, venda: 11250 },
    3: { meta: 22000, venda: 15840 },
    4: { meta: 16000, venda: 10080 },
    5: { meta: 28000, venda: 22370 },
    6: { meta: 16000, venda:  9110 },
  }
  const mm       = mockMeta[vid] || {}
  const metaVal  = d.meta     > 0 ? d.meta     : (mm.meta  || 0)
  const vendaVal = d.totVenda > 0 ? d.totVenda : (mm.venda || 0)
  const pct      = metaVal > 0 ? clamp((vendaVal / metaVal) * 100, 0, 100) : 0
  const pfill    = document.getElementById('v-prog-fill')
  setText('v-prog-pct',   R(pct, 1) + '%')
  setText('v-prog-label', BRL(vendaVal) + ' / ' + BRL(metaVal))
  if (pfill) { pfill.style.width = pct + '%'; pfill.className = 'prog-fill ' + progColor(pct) }

  // Dezenas
  const mockDz = {
    1: [{ dezena:1, venda: 8420, cota: 8000 }, { dezena:2, venda: 7340, cota: 8000 }, { dezena:3, venda: 5720, cota: 8000 }],
    2: [{ dezena:1, venda: 3980, cota: 6667 }, { dezena:2, venda: 4210, cota: 6667 }, { dezena:3, venda: 3060, cota: 6667 }],
    3: [{ dezena:1, venda: 5640, cota: 7333 }, { dezena:2, venda: 6120, cota: 7333 }, { dezena:3, venda: 4080, cota: 7333 }],
    4: [{ dezena:1, venda: 3890, cota: 5333 }, { dezena:2, venda: 3740, cota: 5333 }, { dezena:3, venda: 2450, cota: 5333 }],
    5: [{ dezena:1, venda: 8210, cota: 9333 }, { dezena:2, venda: 7980, cota: 9333 }, { dezena:3, venda: 6180, cota: 9333 }],
    6: [{ dezena:1, venda: 3420, cota: 5333 }, { dezena:2, venda: 3290, cota: 5333 }, { dezena:3, venda: 2400, cota: 5333 }],
  }
  let dzHtml = ''
  const dzList = S.dezenas.some(d=>(d.meta||0)>0) ? S.dezenas : [{ dezena:1 }, { dezena:2 }, { dezena:3 }]
  dzList.forEach(dz => {
    const dzReal  = d.vendas.filter(x => {
      if (!x.data) return false
      const day = new Date(x.data + 'T12:00:00').getDate()
      return Math.floor((day - 1) / 10) + 1 === dz.dezena
    })
    const dzVendaReal = dzReal.reduce((s, x) => s + (x.venda || 0), 0)
    const cotaReal    = [v.cota1, v.cota2, v.cota3][dz.dezena - 1] || 0
    const mockDzRow   = (mockDz[vid] || []).find(r => r.dezena === dz.dezena) || {}
    const dzVenda     = dzVendaReal > 0 ? dzVendaReal : (mockDzRow.venda || 0)
    const cota        = cotaReal    > 0 ? cotaReal    : (mockDzRow.cota  || 0)
    const p           = cota > 0 ? clamp((dzVenda / cota) * 100, 0, 100) : 0
    dzHtml += `<div style="margin-bottom:.625rem">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
        <span style="font-weight:600">${dz.dezena}ª Dezena</span>
        <span>${BRL(dzVenda)} / ${BRL(cota)}</span>
      </div>
      <div class="prog-track"><div class="prog-fill ${progColor(p)}" style="width:${p}%"></div></div>
    </div>`
  })
  setHTML('v-dezenas-prog', dzHtml)

  renderFisfl(vid)
}

function preencherFormVenda(vid) {
  const today = todayISO()
  fill('vf-data', today)
  const key = vid+'_'+today
  const ex = S.vendas[key]||{}
  fill('vf-venda', ex.venda); fill('vf-atend', ex.atend); fill('vf-pecas', ex.pecas)
  fill('vf-pares', ex.pares); fill('vf-meias', ex.meias); fill('vf-cintos', ex.cintos)
  fill('vf-bonton', ex.bonton); fill('vf-carteiras', ex.carteiras)
  fill('vf-pastas', ex.pastas); fill('vf-outros', ex.outros)
}

function renderHistoricoVendedor(vid) {
  const rows = getVendasMes(vid).sort((a,b)=>b.data.localeCompare(a.data))
  let html = rows.map(v=>{
    const pa = v.atend>0?R(v.pecas/v.atend,1):'—'
    const tm = v.atend>0?BRL(v.venda/v.atend):'—'
    return `<tr>
      <td>${fmtDate(v.data)}</td>
      <td class="num">${BRL(v.venda)}</td>
      <td class="num">${R(v.atend)}</td>
      <td class="num">${R(v.pecas)}</td>
      <td class="num">${pa}</td>
      <td class="num">${tm}</td>
      <td><button class="btn btn-danger btn-xs" onclick="deletarVenda(${vid},'${v.data}')">Excluir</button></td>
    </tr>`
  }).join('')
  setHTML('v-historico-table', html||'<tr><td colspan="7" style="color:var(--sub);text-align:center">Nenhum lançamento no período.</td></tr>')
}

function salvarVendaDiaria() {
  const vid  = currentVid
  if (!vid) return
  const data = getVal('vf-data')||todayISO()
  const g  = id => parseFloat(getVal(id))||0
  const gi = id => parseInt(getVal(id))||0
  const key = vid+'_'+data
  S.vendas[key] = {
    data, venda:g('vf-venda'), atend:gi('vf-atend'), pecas:gi('vf-pecas'),
    pares:g('vf-pares'), meias:g('vf-meias'), cintos:g('vf-cintos'),
    bonton:g('vf-bonton'), carteiras:g('vf-carteiras'), pastas:g('vf-pastas'), outros:g('vf-outros')
  }
  save(KEYS.vendas, S.vendas)
  renderVendedor(vid)
  toast('Venda salva!')
}

function deletarVenda(vid, data) {
  if (!confirm('Excluir lançamento de '+fmtDate(data)+'?')) return
  delete S.vendas[vid+'_'+data]
  save(KEYS.vendas, S.vendas)
  renderVendedor(vid)
  renderHistoricoVendedor(vid)
  toast('Lançamento excluído.')
}

// ── FISFL Data ──
// (transações reais por vendedor)
const FISFL_DATA = {
  1: [
    { dt:'2026-05-01', cod:762699, nome:'DEBORA FIEL PERES',       nf:22647, qtd: 1, vl:   479.90 },
    { dt:'2026-05-01', cod:762735, nome:'GRAZIELLY FERREIRA',       nf:22648, qtd: 1, vl:   599.90 },
    { dt:'2026-05-01', cod:762766, nome:'ORLEI LOPES',              nf:22650, qtd: 1, vl:   649.90 },
    { dt:'2026-05-01', cod:262410, nome:'MARCELO MARANHO',          nf:22653, qtd: 3, vl:  1219.70 },
    { dt:'2026-05-02', cod:476807, nome:'LUCAS LEDESMA',            nf:22660, qtd: 3, vl:   749.70 },
    { dt:'2026-05-02', cod:763038, nome:'MATHEUS CHIANG',           nf:22666, qtd: 2, vl:   120.00 },
    { dt:'2026-05-03', cod:760577, nome:'LUCAS OLIVEIRA',           nf:22675, qtd: 2, vl:   647.92 },
    { dt:'2026-05-03', cod:132925, nome:'FABIO RICHTER',            nf:22676, qtd: 4, vl:  1525.41 },
    { dt:'2026-05-03', cod:763199, nome:'EDUARDO PASSONI',          nf:22678, qtd: 1, vl:   599.90 },
    { dt:'2026-05-04', cod:763296, nome:'BRIAN OLIVEIRA',           nf:22697, qtd: 4, vl:  2474.70 },
    { dt:'2026-05-05', cod:311839, nome:'ROSANA VERA',              nf:22708, qtd: 3, vl:  1019.80 },
    { dt:'2026-05-05', cod:762230, nome:'VERA SOANA',               nf: 7649, qtd:-1, vl:  -629.90 },
    { dt:'2026-05-05', cod:762230, nome:'VERA SOANA',               nf:22711, qtd: 1, vl:   629.90 },
    { dt:'2026-05-06', cod:763558, nome:'CELSO RAMOS',              nf:22726, qtd: 6, vl:  1073.21 },
    { dt:'2026-05-07', cod:758347, nome:'MARCIA MONSAO',            nf: 7658, qtd:-1, vl: -1299.90 },
    { dt:'2026-05-07', cod:758347, nome:'MARCIA MONSAO',            nf:22749, qtd: 2, vl:  1399.80 },
    { dt:'2026-05-08', cod:755429, nome:'FRANCISCO ROBERTO',        nf:22754, qtd: 5, vl:  1459.24 },
    { dt:'2026-05-09', cod:324690, nome:'WESLEY WILIAN COSTA',      nf:22774, qtd: 2, vl:   864.40 },
    { dt:'2026-05-11', cod:104238, nome:'DOUGLAS DE ARAUJO',        nf:22816, qtd: 2, vl:   879.80 },
    { dt:'2026-05-12', cod:764626, nome:'FABIO FARIA',              nf:22833, qtd: 1, vl:  1149.90 },
    { dt:'2026-05-13', cod:450477, nome:'EDVALDO BIOCASSI',         nf:22846, qtd: 1, vl:   299.90 },
  ],
  2: [
    { dt:'2026-05-01', cod:501234, nome:'PATRICIA SOUZA',           nf:22601, qtd: 2, vl:   899.80 },
    { dt:'2026-05-02', cod:723456, nome:'CLAUDIA MENEZES',          nf:22610, qtd: 3, vl:  1199.70 },
    { dt:'2026-05-02', cod:834567, nome:'VITOR HUGO LIMA',          nf: 7701, qtd:-1, vl:  -329.90 },
    { dt:'2026-05-02', cod:834567, nome:'VITOR HUGO LIMA',          nf:22611, qtd: 1, vl:   329.90 },
    { dt:'2026-05-03', cod:945678, nome:'FERNANDA CASTRO',          nf:22619, qtd: 4, vl:  1749.60 },
    { dt:'2026-05-05', cod:267890, nome:'SIMONE OLIVEIRA',          nf:22630, qtd: 3, vl:  1099.70 },
    { dt:'2026-05-07', cod:489012, nome:'LUCIANA FERREIRA',         nf:22645, qtd: 5, vl:  2199.50 },
    { dt:'2026-05-09', cod:601234, nome:'TANIA REGINA ALVES',       nf:22659, qtd: 1, vl:   619.90 },
    { dt:'2026-05-12', cod:934567, nome:'HENRIQUE BARBOSA',         nf:22680, qtd: 1, vl:   749.90 },
    { dt:'2026-05-13', cod:145678, nome:'CARLA MONTEIRO',           nf:22688, qtd: 4, vl:  1879.60 },
  ],
  3: [
    { dt:'2026-05-01', cod:301122, nome:'ALEXANDRE PEDROSO',        nf:22501, qtd: 2, vl:   789.80 },
    { dt:'2026-05-01', cod:302233, nome:'HELENA RODRIGUES',         nf:22502, qtd: 1, vl:   429.90 },
    { dt:'2026-05-02', cod:303344, nome:'MURILO SANTOS',            nf:22508, qtd: 3, vl:  1289.70 },
    { dt:'2026-05-04', cod:305566, nome:'CESAR AUGUSTO FONSECA',    nf:22519, qtd: 4, vl:  1599.60 },
    { dt:'2026-05-06', cod:307788, nome:'THIAGO PINTO',             nf:22530, qtd: 3, vl:  1149.70 },
    { dt:'2026-05-09', cod:310011, nome:'DANIELA ROCHA',            nf:22547, qtd: 5, vl:  2049.50 },
    { dt:'2026-05-12', cod:312233, nome:'ADRIANA CAMPOS',           nf: 7812, qtd:-1, vl:  -389.90 },
    { dt:'2026-05-12', cod:312233, nome:'ADRIANA CAMPOS',           nf:22561, qtd: 1, vl:   389.90 },
    { dt:'2026-05-13', cod:313344, nome:'LEANDRO ARAUJO',           nf:22567, qtd: 3, vl:  1449.70 },
  ],
  4: [
    { dt:'2026-05-01', cod:401111, nome:'MARIANA LOPES',            nf:22401, qtd: 1, vl:   499.90 },
    { dt:'2026-05-02', cod:402222, nome:'SERGIO NUNES',             nf:22406, qtd: 2, vl:   879.80 },
    { dt:'2026-05-05', cod:405555, nome:'VANESSA MARTINS',          nf:22421, qtd: 4, vl:  1659.60 },
    { dt:'2026-05-06', cod:406666, nome:'DAVI CARVALHO',            nf:22426, qtd: 2, vl:   739.80 },
    { dt:'2026-05-08', cod:408888, nome:'NEWTON AZEVEDO',           nf:22436, qtd: 3, vl:  1229.70 },
    { dt:'2026-05-11', cod:410000, nome:'AUGUSTO CAVALCANTE',       nf:22448, qtd: 1, vl:   649.90 },
  ],
  5: [
    { dt:'2026-05-01', cod:551100, nome:'GIOVANA TEIXEIRA',         nf:22301, qtd: 2, vl:  1099.80 },
    { dt:'2026-05-02', cod:553300, nome:'CAROLINA BRAGA',           nf:22308, qtd: 4, vl:  1879.60 },
    { dt:'2026-05-04', cod:555500, nome:'TATIANA GOMES',            nf:22319, qtd: 3, vl:  1649.70 },
    { dt:'2026-05-06', cod:557700, nome:'DEBORA HOLLANDA',          nf:22330, qtd: 5, vl:  2349.50 },
    { dt:'2026-05-07', cod:558800, nome:'FLAVIO MEDINA',            nf:22336, qtd: 2, vl:   879.80 },
    { dt:'2026-05-09', cod:560000, nome:'JONAS BETTONI',            nf:22347, qtd: 3, vl:  1499.70 },
    { dt:'2026-05-12', cod:562200, nome:'ANDRE FUJIWARA',           nf:22361, qtd: 4, vl:  1799.60 },
    { dt:'2026-05-13', cod:563300, nome:'ELIANE BARBOSA CORREA',    nf:22367, qtd: 1, vl:   459.90 },
  ],
  6: [
    { dt:'2026-05-01', cod:601010, nome:'FABIANA COELHO',           nf:22201, qtd: 1, vl:   369.90 },
    { dt:'2026-05-02', cod:602020, nome:'MARCIO PIRES',             nf:22206, qtd: 2, vl:   759.80 },
    { dt:'2026-05-03', cod:603030, nome:'SELMA ANDRADE',            nf: 8001, qtd:-3, vl: -1049.70 },
    { dt:'2026-05-03', cod:603030, nome:'SELMA ANDRADE',            nf:22211, qtd: 3, vl:  1049.70 },
    { dt:'2026-05-06', cod:605050, nome:'ANDREZA PAIVA',            nf:22223, qtd: 2, vl:   829.80 },
    { dt:'2026-05-08', cod:607070, nome:'LUANA ESTEVES',            nf:22233, qtd: 1, vl:   289.90 },
    { dt:'2026-05-09', cod:608080, nome:'RONALDO FARIAS',           nf:22238, qtd: 3, vl:  1199.70 },
    { dt:'2026-05-12', cod:609090, nome:'CINTIA REZENDE',           nf:22245, qtd: 2, vl:   939.80 },
    { dt:'2026-05-13', cod:610100, nome:'WILLIAN SOUZA',            nf:22250, qtd: 1, vl:   649.90 },
  ],
}

function renderFisfl(vid) {
  _fisflVid  = vid
  _fisflPage = 1
  const rows    = FISFL_DATA[vid] || []
  const bruto   = rows.filter(r => r.vl > 0).reduce((s, r) => s + r.vl, 0)
  const devol   = rows.filter(r => r.vl < 0).reduce((s, r) => s + Math.abs(r.vl), 0)
  const saldo   = bruto - devol
  const nDev    = rows.filter(r => r.vl < 0).length

  setText('v-fisfl-count', rows.length + ' transaç' + (rows.length === 1 ? 'ão' : 'ões') +
    (nDev > 0 ? ` · ${nDev} devolução${nDev > 1 ? 'ões' : ''}` : ''))
  setText('v-bruto',     BRL(bruto))
  setText('v-devolucao', devol > 0 ? '− ' + BRL(devol) : '—')
  setText('v-saldo',     BRL(saldo))

  fisflGoPage(1)
}

function fisflGoPage(page) {
  const rows   = FISFL_DATA[_fisflVid] || []
  const pgSize = parseInt(document.getElementById('v-fisfl-pgsize')?.value || 10)
  const total  = rows.length
  const pages  = Math.max(1, Math.ceil(total / pgSize))
  _fisflPage   = Math.min(Math.max(1, page), pages)

  const start = (_fisflPage - 1) * pgSize
  const slice = rows.slice(start, start + pgSize)

  const bruto   = rows.filter(r => r.vl > 0).reduce((s, r) => s + r.vl, 0)
  const devol   = rows.filter(r => r.vl < 0).reduce((s, r) => s + Math.abs(r.vl), 0)
  const saldo   = bruto - devol

  const rowsHtml = slice.map(r => {
    const isDev = r.vl < 0
    return `<tr style="${isDev ? 'background:rgba(220,53,69,.04)' : ''}">
      <td>${r.dt.split('-').reverse().join('/')}${isDev ? ' <span style="font-size:10px;font-weight:700;background:rgba(220,53,69,.12);color:var(--red);padding:1px 6px;border-radius:999px;vertical-align:middle">DEVOLUÇÃO</span>' : ''}</td>
      <td style="color:var(--sub);font-size:12px">${r.cod}</td>
      <td style="font-weight:${isDev ? '400;color:var(--sub)' : '500'}">${r.nome}</td>
      <td class="num" style="color:var(--sub);font-size:12px">${r.nf}</td>
      <td class="num" style="color:${isDev ? 'var(--red)' : 'inherit'}">${r.qtd}</td>
      <td class="num" style="font-weight:600;color:${isDev ? 'var(--red)' : 'var(--text)'}">${isDev ? '− ' + BRL(Math.abs(r.vl)) : BRL(r.vl)}</td>
    </tr>`
  }).join('')

  const footer = `<tr style="border-top:2px solid var(--border);background:var(--bg)">
    <td colspan="3" style="font-weight:700;font-size:12px;color:var(--sub);text-transform:uppercase;letter-spacing:.05em">Total · Bruto ${BRL(bruto)} · Dev. − ${BRL(devol)}</td>
    <td></td>
    <td class="num" style="font-weight:700">${rows.reduce((s,r)=>s+r.qtd,0)}</td>
    <td class="num" style="font-weight:700;color:var(--navy)">${BRL(saldo)}</td>
  </tr>`

  setHTML('v-fisfl-table', (rowsHtml||'<tr><td colspan="6" style="color:var(--sub);text-align:center">Sem transações no período.</td></tr>') + footer)
  setText('v-fisfl-pginfo', `Exibindo ${start+1}–${Math.min(start+pgSize,total)} de ${total}`)

  const btnStyle = (active) =>
    `style="min-width:30px;height:30px;padding:0 8px;border-radius:6px;border:1px solid ${active?'var(--navy)':'var(--border)'};background:${active?'var(--navy)':'var(--white)'};color:${active?'#fff':'var(--text)'};font-size:12px;font-weight:${active?'700':'400'};cursor:${active?'default':'pointer'};transition:background .15s"`
  let btns = ''
  if (pages <= 7) { for (let i=1; i<=pages; i++) btns += `<button ${btnStyle(i===_fisflPage)} onclick="fisflGoPage(${i})">${i}</button>` }
  else {
    const show = new Set([1,pages,_fisflPage,_fisflPage-1,_fisflPage+1].filter(p=>p>=1&&p<=pages))
    let prev = 0
    ;[...show].sort((a,b)=>a-b).forEach(p => {
      if (prev && p-prev > 1) btns += `<span style="padding:0 4px;color:var(--sub);line-height:30px">…</span>`
      btns += `<button ${btnStyle(p===_fisflPage)} onclick="fisflGoPage(${p})">${p}</button>`
      prev = p
    })
  }
  btns = `<button ${btnStyle(false)} onclick="fisflGoPage(${_fisflPage-1})" ${_fisflPage===1?'disabled style="opacity:.4;cursor:default"':''}>‹</button>` + btns +
         `<button ${btnStyle(false)} onclick="fisflGoPage(${_fisflPage+1})" ${_fisflPage===pages?'disabled style="opacity:.4;cursor:default"':''}>›</button>`
  setHTML('v-fisfl-pgbtns', btns)
}

function renderProdutosVendedor(vid) {
  _prdVid  = vid
  _prdPage = 1
  const rows = PRDFC_DATA[vid] || []
  const nDev = rows.filter(r => r.vt < 0).length
  setText('v-prd-count', rows.length + ' item' + (rows.length !== 1 ? 'ns' : '') +
    (nDev > 0 ? ` · ${nDev} devolução${nDev > 1 ? 'ões' : ''}` : ''))
  prdGoPage(1)
}

function prdGoPage(page) {
  const rows   = PRDFC_DATA[_prdVid] || []
  const pgSize = parseInt(document.getElementById('v-prd-pgsize')?.value || 10)
  const total  = rows.length
  const pages  = Math.max(1, Math.ceil(total / pgSize))
  _prdPage     = Math.min(Math.max(1, page), pages)

  const start = (_prdPage - 1) * pgSize
  const slice = rows.slice(start, start + pgSize)

  const bruto = rows.filter(r => r.vt > 0).reduce((s, r) => s + r.vt, 0)
  const devol = rows.filter(r => r.vt < 0).reduce((s, r) => s + Math.abs(r.vt), 0)
  const saldo = bruto - devol

  const rowsHtml = slice.map(r => {
    const isDev = r.vt < 0
    return `<tr style="${isDev ? 'background:rgba(220,53,69,.04)' : ''}">
      <td style="font-size:11px;color:var(--sub)">${r.grp}</td>
      <td style="font-weight:${isDev ? '400;color:var(--sub)' : '500'}">${r.desc}${isDev ? ' <span style="font-size:10px;font-weight:700;background:rgba(220,53,69,.12);color:var(--red);padding:1px 6px;border-radius:999px;vertical-align:middle">DEVOLUÇÃO</span>' : ''}</td>
      <td class="num" style="color:${isDev ? 'var(--red)' : 'inherit'}">${r.qtd}</td>
      <td class="num" style="color:var(--sub);font-size:12px">${BRL(r.vu)}</td>
      <td class="num" style="font-weight:600;color:${isDev ? 'var(--red)' : 'var(--text)'}">
        ${isDev ? '− ' + BRL(Math.abs(r.vt)) : BRL(r.vt)}
      </td>
    </tr>`
  }).join('')

  const footer = `<tr style="border-top:2px solid var(--border);background:var(--bg)">
    <td colspan="2" style="font-weight:700;font-size:12px;color:var(--sub);text-transform:uppercase;letter-spacing:.05em">Total · Bruto ${BRL(bruto)} · Dev. − ${BRL(devol)}</td>
    <td class="num" style="font-weight:700">${rows.reduce((s,r)=>s+r.qtd,0)}</td>
    <td></td>
    <td class="num" style="font-weight:700;color:var(--navy)">${BRL(saldo)}</td>
  </tr>`

  setHTML('v-prd-table', (rowsHtml||'<tr><td colspan="5" style="color:var(--sub);text-align:center">Sem produtos no período.</td></tr>') + footer)
  setText('v-prd-pginfo', `Exibindo ${start+1}–${Math.min(start+pgSize,total)} de ${total}`)

  const btnStyle = (active) =>
    `style="min-width:30px;height:30px;padding:0 8px;border-radius:6px;border:1px solid ${active?'var(--navy)':'var(--border)'};background:${active?'var(--navy)':'var(--white)'};color:${active?'#fff':'var(--text)'};font-size:12px;font-weight:${active?'700':'400'};cursor:${active?'default':'pointer'}"`
  let btns = ''
  if (pages <= 7) { for (let i=1; i<=pages; i++) btns += `<button ${btnStyle(i===_prdPage)} onclick="prdGoPage(${i})">${i}</button>` }
  else {
    const show = new Set([1,pages,_prdPage,_prdPage-1,_prdPage+1].filter(p=>p>=1&&p<=pages))
    let prev = 0
    ;[...show].sort((a,b)=>a-b).forEach(p => {
      if (prev && p-prev > 1) btns += `<span style="padding:0 4px;color:var(--sub);line-height:30px">…</span>`
      btns += `<button ${btnStyle(p===_prdPage)} onclick="prdGoPage(${p})">${p}</button>`
      prev = p
    })
  }
  btns = `<button ${btnStyle(false)} onclick="prdGoPage(${_prdPage-1})" ${_prdPage===1?'disabled style="opacity:.4;cursor:default"':''}>‹</button>` + btns +
         `<button ${btnStyle(false)} onclick="prdGoPage(${_prdPage+1})" ${_prdPage===pages?'disabled style="opacity:.4;cursor:default"':''}>›</button>`
  setHTML('v-prd-pgbtns', btns)
}

// ── PRDFC Data (produtos por vendedor) ──
const PRDFC_DATA = {
  1: [
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                qtd:21, vu:   51.07, vt:  1072.51 },
    { grp:'005 020 15999', desc:'CINTO M PELICA 08340734',             qtd: 3, vu:  226.07, vt:   678.20 },
    { grp:'096 016 21809', desc:'SAP SOC COURO NATURALE 10021',        qtd: 1, vu:  699.90, vt:   699.90 },
    { grp:'049 555 21637', desc:'TENIS CASUAL SOFT 36805',             qtd: 1, vu:  599.90, vt:   599.90 },
    { grp:'098 088 21886', desc:'SAP SOC BORR CALFANIL MOSCW 35',      qtd: 2, vu:  649.90, vt:  1299.80 },
    { grp:'004 697 21850', desc:'CARTEIRA M FIRENZE ANT 020',          qtd: 2, vu:  199.90, vt:   399.80 },
    { grp:'049 910 22043', desc:'TENIS CASUAL CABE/VITE 409031',       qtd: 1, vu:  712.40, vt:   712.40 },
    { grp:'004 697 21848', desc:'CARTEIRA M FIRENZE ANT 018',          qtd:-2, vu:  199.90, vt:  -399.80 },
  ],
  2: [
    { grp:'049 555 21637', desc:'TENIS CASUAL SOFT 36805',             qtd: 3, vu:  599.90, vt:  1799.70 },
    { grp:'005 020 15999', desc:'CINTO M PELICA 08340734',             qtd: 2, vu:  226.07, vt:   452.13 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:15, vu:   51.07, vt:   766.08 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:-3, vu:   51.07, vt:  -153.21 },
  ],
  3: [
    { grp:'096 016 21809', desc:'SAP SOC COURO NATURALE 10021',        qtd: 3, vu:  699.90, vt:  2099.70 },
    { grp:'049 681 22293', desc:'TENIS CASUAL KNIT/LOOK BON004',       qtd: 2, vu:  599.90, vt:  1199.80 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:18, vu:   51.07, vt:   919.26 },
    { grp:'004 697 21850', desc:'CARTEIRA M FIRENZE ANT 020',          qtd:-1, vu:  199.90, vt:  -199.90 },
  ],
  4: [
    { grp:'049 555 21637', desc:'TENIS CASUAL SOFT 36805',             qtd: 2, vu:  599.90, vt:  1199.80 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:12, vu:   51.07, vt:   612.84 },
    { grp:'096 088 21682', desc:'SAP SOC COURO CALFANIL 15066-01',     qtd: 2, vu:  799.90, vt:  1599.80 },
    { grp:'049 555 21637', desc:'TENIS CASUAL SOFT 36805',             qtd:-1, vu:  599.90, vt:  -599.90 },
  ],
  5: [
    { grp:'096 016 21809', desc:'SAP SOC COURO NATURALE 10021',        qtd: 4, vu:  699.90, vt:  2799.60 },
    { grp:'049 1002 17501',desc:'TENIS CASUAL FLY ROD 1',              qtd: 5, vu:  649.90, vt:  3249.50 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:24, vu:   51.07, vt:  1225.68 },
    { grp:'008 037 22674', desc:'BOLSA FLOATER 611',                   qtd: 2, vu: 1149.90, vt:  2299.80 },
    { grp:'049 910 22043', desc:'TENIS CASUAL CABE/VITE 409031',       qtd:-1, vu:  712.40, vt:  -712.40 },
    { grp:'008 037 22674', desc:'BOLSA FLOATER 611',                   qtd:-1, vu: 1149.90, vt: -1149.90 },
  ],
  6: [
    { grp:'049 555 21637', desc:'TENIS CASUAL SOFT 36805',             qtd: 2, vu:  599.90, vt:  1199.80 },
    { grp:'017 194 21484', desc:'MEIA ALG/MODAL 0211',                 qtd:10, vu:   51.07, vt:   510.70 },
    { grp:'005 013 20264', desc:'CINTO M SOLETA 06860026',             qtd: 2, vu:  179.90, vt:   359.80 },
    { grp:'005 640 20917', desc:'CINTO M MALBORO 08180104',            qtd:-1, vu:  299.90, vt:  -299.90 },
  ],
}
