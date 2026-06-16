// ── Vendas Dezenas ──
// Dependências: state.js, resumo.js (getVendasMes)

function filtrarDzVend(vid, btn) {
  dzVendFilter = vid
  document.querySelectorAll('#dz-vend-chips button').forEach(b => b.classList.remove('active'))
  if (btn) {
    btn.classList.add('active')
  } else {
    document.querySelectorAll('#dz-vend-chips button').forEach(b => {
      const bVid = b.dataset.vid === undefined ? null : parseInt(b.dataset.vid)
      if ((vid === null && bVid === null) || bVid === vid) b.classList.add('active')
    })
  }
  document.querySelectorAll('#p-dz-table tr[data-vid]').forEach(tr => {
    tr.style.display = (vid === null || tr.dataset.vid == vid) ? '' : 'none'
  })
}

function toggleDzColPanel(e) {
  e.stopPropagation()
  const panel = document.getElementById('dz-col-panel')
  panel.style.display = panel.style.display === 'none' ? '' : 'none'
}

function toggleDzCol(idx, checked) {
  if (checked) dzHiddenCols.delete(idx)
  else         dzHiddenCols.add(idx)
  applyDzColVisibility()
}

function applyDzColVisibility() {
  const table = document.getElementById('p-dz-table-el')
  if (!table) return
  table.querySelectorAll('[data-col]').forEach(cell => {
    const idx = parseInt(cell.dataset.col)
    cell.style.display = dzHiddenCols.has(idx) ? 'none' : ''
  })
}

document.addEventListener('click', () => {
  const panel = document.getElementById('dz-col-panel')
  if (panel) panel.style.display = 'none'
})

function renderDezenas() {
  const ind   = S.ind
  const nVend = S.vendedores.length || 6
  const dezTemDados = S.dezenas.some(d => (d.meta || 0) > 0)
  const _dezenas    = dezTemDados ? S.dezenas : [
    { dezena:1, meta:40000 }, { dezena:2, meta:40000 }, { dezena:3, meta:40000 }
  ]
  const _ind = {
    pa: ind.pa || 2.5, tm: ind.tm || 800,
    pares: ind.pares || 0.60, meias: ind.meias || 0.52,
    cintos: ind.cintos || 0.26, bonton: ind.bonton || 0.40,
    carteiras: ind.carteiras || 0.18, pastas: ind.pastas || 0.08, outros: ind.outros || 0.13
  }

  function dezenaDePrev(data) {
    const d = new Date(data+'T12:00:00').getDate()
    return Math.min(Math.floor((d-1)/10)+1, 3)
  }
  function calcDzStatsPrev(entries, dz) {
    const rows      = entries.filter(x => x.data && dezenaDePrev(x.data) === dz)
    const venda     = rows.reduce((s,x)=>s+(x.venda||0), 0)
    const atend     = rows.reduce((s,x)=>s+(x.atend||0), 0)
    const pecas     = rows.reduce((s,x)=>s+(x.pecas||0), 0)
    const pares     = rows.reduce((s,x)=>s+(x.pares||0), 0)
    const meias     = rows.reduce((s,x)=>s+(x.meias||0), 0)
    const cintos    = rows.reduce((s,x)=>s+(x.cintos||0), 0)
    const bonton    = rows.reduce((s,x)=>s+(x.bonton||0), 0)
    const carteiras = rows.reduce((s,x)=>s+(x.carteiras||0), 0)
    const pastas    = rows.reduce((s,x)=>s+(x.pastas||0), 0)
    const outros    = rows.reduce((s,x)=>s+(x.outros||0), 0)
    const maiorTM   = rows.reduce((max,x)=>Math.max(max, x.atend>0?x.venda/x.atend:0), 0)
    return { venda, atend, pecas, pares, meias, cintos, bonton, carteiras, pastas, outros,
             maiorTM, poderiaTerVendido: maiorTM*atend, diferenca: maiorTM*atend - venda }
  }

  setHTML('p-dz-thead', '<tr>' + DZ_COLS.map((c, i) =>
    `<th data-col="${i+1}"${c.num?' class="num"':''}>${c.label}</th>`
  ).join('') + '</tr>')

  setHTML('dz-vend-chips', [
    `<button class="tab ${dzVendFilter===null?'active':''}" onclick="filtrarDzVend(null,this)">Todos</button>`,
    ...S.vendedores.map(v =>
      `<button class="tab ${dzVendFilter===v.id?'active':''}" data-vid="${v.id}" onclick="filtrarDzVend(${v.id},this)">${v.nome.split(' ')[0]}</button>`
    )
  ].join(''))

  setHTML('dz-col-checks', DZ_COLS.map((col, i) => {
    const idx     = i + 1
    const checked = !dzHiddenCols.has(idx)
    return `<label style="display:flex;align-items:center;gap:6px;font-size:13px;padding:3px 0;cursor:${col.fixed?'default':'pointer'};color:var(--text)">
      <input type="checkbox" ${checked?'checked':''} ${col.fixed?'disabled':''} onchange="toggleDzCol(${idx},this.checked)" style="accent-color:var(--green);cursor:${col.fixed?'default':'pointer'}">
      ${col.label}
    </label>`
  }).join(''))

  const MOCK_DZ_STATS = {
    1: { 1:{venda:8420,atend:29,pecas:72,pares:18,meias:15,cintos:8,bonton:12,carteiras:5,pastas:2,outros:3,maiorTM:920},
         2:{venda:7340,atend:25,pecas:63,pares:15,meias:12,cintos:7,bonton:10,carteiras:4,pastas:1,outros:2,maiorTM:880},
         3:{venda:5720,atend:20,pecas:47,pares:11,meias:10,cintos:5,bonton:8, carteiras:3,pastas:1,outros:2,maiorTM:840} },
    2: { 1:{venda:3980,atend:15,pecas:34,pares:8, meias:7, cintos:4,bonton:6, carteiras:2,pastas:1,outros:1,maiorTM:720},
         2:{venda:4210,atend:16,pecas:37,pares:9, meias:8, cintos:4,bonton:6, carteiras:2,pastas:1,outros:1,maiorTM:740},
         3:{venda:3060,atend:12,pecas:27,pares:6, meias:5, cintos:3,bonton:5, carteiras:2,pastas:1,outros:1,maiorTM:680} },
    3: { 1:{venda:5640,atend:21,pecas:49,pares:12,meias:10,cintos:5,bonton:9, carteiras:3,pastas:1,outros:2,maiorTM:810},
         2:{venda:6120,atend:23,pecas:53,pares:13,meias:11,cintos:6,bonton:9, carteiras:3,pastas:2,outros:2,maiorTM:850},
         3:{venda:4080,atend:17,pecas:40,pares:10,meias:8, cintos:4,bonton:7, carteiras:3,pastas:1,outros:2,maiorTM:760} },
    4: { 1:{venda:3890,atend:14,pecas:30,pares:7, meias:6, cintos:3,bonton:5, carteiras:2,pastas:1,outros:1,maiorTM:690},
         2:{venda:3740,atend:14,pecas:29,pares:7, meias:6, cintos:3,bonton:5, carteiras:2,pastas:1,outros:1,maiorTM:670},
         3:{venda:2450,atend:10,pecas:20,pares:5, meias:4, cintos:2,bonton:4, carteiras:1,pastas:1,outros:1,maiorTM:610} },
    5: { 1:{venda:8210,atend:27,pecas:70,pares:17,meias:14,cintos:8,bonton:11,carteiras:5,pastas:2,outros:3,maiorTM:980},
         2:{venda:7980,atend:26,pecas:68,pares:16,meias:14,cintos:7,bonton:11,carteiras:4,pastas:2,outros:3,maiorTM:960},
         3:{venda:6180,atend:21,pecas:51,pares:12,meias:11,cintos:6,bonton:9, carteiras:4,pastas:2,outros:2,maiorTM:890} },
    6: { 1:{venda:3420,atend:13,pecas:28,pares:7, meias:5, cintos:3,bonton:5, carteiras:2,pastas:1,outros:1,maiorTM:650},
         2:{venda:3290,atend:12,pecas:27,pares:6, meias:5, cintos:3,bonton:4, carteiras:2,pastas:1,outros:1,maiorTM:630},
         3:{venda:2400,atend:9, pecas:19,pares:5, meias:4, cintos:2,bonton:4, carteiras:1,pastas:1,outros:1,maiorTM:580} },
  }

  let dzVHtml = ''
  S.vendedores.forEach((v, vi) => {
    const entries  = getVendasMes(v.id)
    const nDz      = _dezenas.length || 1
    _dezenas.forEach((dz, di) => {
      const stReal   = calcDzStatsPrev(entries, dz.dezena)
      const mkSt     = (MOCK_DZ_STATS[v.id]||{})[dz.dezena] || {}
      const st       = stReal.venda > 0 ? stReal : {
        venda: mkSt.venda||0, atend: mkSt.atend||0, pecas: mkSt.pecas||0,
        pares: mkSt.pares||0, meias: mkSt.meias||0, cintos: mkSt.cintos||0,
        bonton: mkSt.bonton||0, carteiras: mkSt.carteiras||0, pastas: mkSt.pastas||0,
        outros: mkSt.outros||0, maiorTM: mkSt.maiorTM||0,
        poderiaTerVendido: (mkSt.maiorTM||0)*(mkSt.atend||0),
        diferenca: (mkSt.maiorTM||0)*(mkSt.atend||0)-(mkSt.venda||0)
      }
      const pa       = st.atend>0 ? st.pecas/st.atend : 0
      const tm       = st.atend>0 ? st.venda/st.atend : 0
      const paOk     = _ind.pa>0 && pa>=_ind.pa
      const tmOk     = _ind.tm>0 && tm>=_ind.tm
      const metaVend = nVend>0 ? (dz.meta||0)/nVend : 0
      const rowHide  = dzVendFilter!==null && dzVendFilter!==v.id ? 'display:none;' : ''
      const firstName = v.nome.split(' ')[0]
      const vendCell = di === 0
        ? `<td data-col="1" rowspan="${nDz}" style="font-weight:600;vertical-align:middle;cursor:pointer;white-space:nowrap;color:var(--navy)" onclick="filtrarDzVend(dzVendFilter===${v.id}?null:${v.id},null);renderDezenas()" title="Filtrar por ${firstName}">${firstName}</td>`
        : ''
      dzVHtml += `<tr data-vid="${v.id}" style="${rowHide}${di===0&&vi>0?'border-top:2px solid var(--border)':''}">
        ${vendCell}
        <td data-col="2">${dz.dezena}ª dezena</td>
        <td data-col="3" class="num muted">${BRL(metaVend)}</td>
        <td data-col="4" class="num">${BRL(st.venda)}</td>
        <td data-col="5" class="num">${st.atend||'—'}</td>
        <td data-col="6" class="num">${st.pecas||'—'}</td>
        <td data-col="7" class="num" style="color:${paOk?'#1a7a52':'#842029'};font-weight:600">${st.atend>0?R(pa,2):'—'}</td>
        <td data-col="8" class="num" style="color:${tmOk?'#1a7a52':'#842029'};font-weight:600">${st.atend>0?BRL(tm):'—'}</td>
        <td data-col="9" class="num">${st.pares>0?R(st.pares,1):'—'}</td>
        <td data-col="10" class="num">${st.meias>0?R(st.meias,1):'—'}</td>
        <td data-col="11" class="num">${st.cintos>0?R(st.cintos,1):'—'}</td>
        <td data-col="12" class="num">${st.bonton>0?R(st.bonton,1):'—'}</td>
        <td data-col="13" class="num">${st.carteiras>0?R(st.carteiras,1):'—'}</td>
        <td data-col="14" class="num">${st.pastas>0?R(st.pastas,1):'—'}</td>
        <td data-col="15" class="num">${st.outros>0?R(st.outros,1):'—'}</td>
        <td data-col="16" class="num muted">${st.maiorTM>0?BRL(st.maiorTM):'—'}</td>
        <td data-col="17" class="num" style="color:#7c3aed">${st.poderiaTerVendido>0?BRL(st.poderiaTerVendido):'—'}</td>
        <td data-col="18" class="num" style="color:var(--amber)">${st.diferenca>0?BRL(st.diferenca):'—'}</td>
      </tr>`
    })
  })
  setHTML('p-dz-table', dzVHtml||`<tr><td colspan="${DZ_COLS.length}" style="color:var(--sub);text-align:center">Nenhum vendedor.</td></tr>`)
  applyDzColVisibility()
}

function salvarDezena(id) {
  const dz = S.dezenas.find(d=>d.id===id)
  if (!dz) return
  dz.meta          = parseFloat(document.getElementById('dz-meta-'+id)?.value)||0
  dz.venda_ano_ant = parseFloat(document.getElementById('dz-vaa-'+id)?.value)||0
  dz.obs           = document.getElementById('dz-obs-'+id)?.value||''
  save(KEYS.dezenas, S.dezenas)
}
