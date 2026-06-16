// ── Paginador compartilhado ──
// Uso: setHTML('meu-pager', paginator({ total, page, perPage, goFn:'minhaGoPage', perFn:'minhaSetPer' }))

function paginator(opts) {
  const { total = 0, page = 1, perPage = 25, perPageOpts = [25, 50, 100], goFn, perFn } = opts
  if (total === 0) return ''
  const pages = Math.max(1, Math.ceil(total / perPage))
  const start = Math.min(total, (page - 1) * perPage + 1)
  const end   = Math.min(total, page * perPage)
  const fmt   = n => n.toLocaleString('pt-BR')

  const perSel = perFn
    ? `<span class="pager-per">
        <select onchange="${perFn}(+this.value)">
          ${perPageOpts.map(n => `<option value="${n}"${n === perPage ? ' selected' : ''}>${n}</option>`).join('')}
        </select> por página
      </span>`
    : ''

  return `<div class="pager">
    <span class="pager-info">Mostrando <strong>${fmt(start)}–${fmt(end)}</strong> de <strong>${fmt(total)}</strong> registros</span>
    ${perSel}
    <span class="pager-btns">${_pagerBtns(page, pages, goFn)}</span>
  </div>`
}

function _pagerBtns(cur, total, goFn) {
  if (total <= 1) return ''
  const b = (p, label, active, disabled) =>
    `<button class="pager-btn${active ? ' active' : ''}" onclick="${goFn}(${p})"${disabled ? ' disabled' : ''}>${label}</button>`
  const dots = () => `<button class="pager-btn dots" disabled>…</button>`

  let html = b(cur - 1, '←', false, cur <= 1)

  const show = []
  if (total <= 7) {
    for (let i = 1; i <= total; i++) show.push(i)
  } else {
    show.push(1)
    if (cur > 4) show.push('…')
    const lo = Math.max(2, cur - 2), hi = Math.min(total - 1, cur + 2)
    for (let i = lo; i <= hi; i++) show.push(i)
    if (cur < total - 3) show.push('…')
    show.push(total)
  }

  show.forEach(p => {
    html += p === '…' ? dots() : b(p, p, p === cur, false)
  })

  html += b(cur + 1, '→', false, cur >= total)
  return html
}
