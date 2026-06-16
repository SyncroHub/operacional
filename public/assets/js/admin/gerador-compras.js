// ── Gerador de Pedidos de Compra — Importação via arquivo ──────

const GC_API = '/pedidos-compra'

// Estado do módulo
let _gcArquivo  = null   // File selecionado
let _gcParseado = null   // { total, validos, com_erros, pedidos: [] }

// ─── Drag & Drop ────────────────────────────────────────────────

function gcDragOver(e) {
  e.preventDefault()
  document.getElementById('gc-dropzone').style.borderColor = 'var(--navy-muted)'
  document.getElementById('gc-dropzone').style.background  = 'var(--navy-light)'
}

function gcDragLeave(e) {
  document.getElementById('gc-dropzone').style.borderColor = 'var(--border)'
  document.getElementById('gc-dropzone').style.background  = 'var(--surface-page)'
}

function gcDrop(e) {
  e.preventDefault()
  gcDragLeave(e)
  const file = e.dataTransfer?.files?.[0]
  if (file) _gcDefinirArquivo(file)
}

function gcFileSelected(input) {
  if (input.files?.[0]) _gcDefinirArquivo(input.files[0])
}

function _gcDefinirArquivo(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  if (!['xlsx', 'csv', 'txt'].includes(ext)) {
    _gcAlert('Formato inválido. Use .xlsx, .csv ou .txt.', 'error')
    return
  }
  _gcArquivo = file
  const info = document.getElementById('gc-arquivo-selecionado')
  if (info) { info.style.display = 'flex' }
  const nome = document.getElementById('gc-arquivo-nome')
  if (nome) nome.textContent = `${file.name}  (${_gcFmtBytes(file.size)})`
  const btn = document.getElementById('gc-btn-processar')
  if (btn) { btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer' }
}

function gcLimparArquivo() {
  _gcArquivo = null
  const info = document.getElementById('gc-arquivo-selecionado')
  if (info) info.style.display = 'none'
  const btn = document.getElementById('gc-btn-processar')
  if (btn) { btn.disabled = true; btn.style.opacity = '.4'; btn.style.cursor = 'not-allowed' }
  const inp = document.getElementById('gc-file-input')
  if (inp) inp.value = ''
}

// ─── Processar (parse + validação) ──────────────────────────────

async function gcProcessarArquivo() {
  if (!_gcArquivo) return

  const btn = document.getElementById('gc-btn-processar')
  _gcSetBtnLoading(btn, 'Processando…')

  const form = new FormData()
  form.append('file', _gcArquivo)

  try {
    const resp = await fetch(`${GC_API}/parse`, { method: 'POST', body: form })
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ detail: resp.statusText }))
      throw new Error(err.detail || `HTTP ${resp.status}`)
    }
    _gcParseado = await resp.json()
    _gcMostrarValidacao()
  } catch (err) {
    _gcAlert(`Erro ao processar arquivo: ${err.message}`, 'error')
  } finally {
    _gcSetBtnLoading(btn, null, 'Processar arquivo')
  }
}

function _gcMostrarValidacao() {
  const d = _gcParseado
  _gcShowStep('validacao')

  _gcTxt('gc-val-total',   d.total)
  _gcTxt('gc-val-validos', d.validos)
  _gcTxt('gc-val-erros',   d.com_erros)

  const valorTotal = d.pedidos
    .filter(p => p.valido && p.pedido)
    .reduce((s, p) => s + (p.pedido.totalAmountOrder || 0), 0)
  _gcTxt('gc-val-valor', _gcFmtMoeda(valorTotal))

  const infoEl = document.getElementById('gc-val-arquivo-info')
  if (infoEl) infoEl.textContent = `Arquivo: ${_gcArquivo?.name || '—'} · ${d.total} pedido${d.total !== 1 ? 's' : ''} encontrado${d.total !== 1 ? 's' : ''}`

  const enviarBtn = document.getElementById('gc-btn-enviar')
  if (enviarBtn) {
    enviarBtn.disabled     = d.validos === 0
    enviarBtn.style.opacity = d.validos > 0 ? '1' : '.4'
    enviarBtn.style.cursor  = d.validos > 0 ? 'pointer' : 'not-allowed'
  }

  _gcRenderTabelaValidacao(d.pedidos)
}

function _gcRenderTabelaValidacao(pedidos) {
  const container = document.getElementById('gc-tabela-pedidos')
  if (!container) return

  if (!pedidos.length) {
    container.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--sub);font-size:13px">Nenhum pedido encontrado no arquivo.</div>'
    return
  }

  const linhas = pedidos.map((p, idx) => {
    const ok     = p.valido
    const cor    = ok ? 'var(--success)' : 'var(--error)'
    const corBg  = ok ? 'var(--success-bg)' : 'var(--error-bg)'
    const label  = ok ? 'Válido' : 'Inválido'
    const ped    = p.pedido
    const cod    = ped?.supplierOrderCode || `pedido ${idx + 1}`
    const filial = ped?.branchCode ?? '—'
    const forn   = ped?.supplierCode ?? '—'
    const itens  = ped?.items?.length ?? 0
    const valor  = ped ? _gcFmtMoeda(ped.totalAmountOrder) : '—'
    const data   = ped ? _gcFmtDataISO(ped.orderDate) : '—'

    const errosHtml = p.erros.length
      ? `<div style="margin-top:.5rem">` +
        p.erros.slice(0, 5).map(e =>
          `<div style="font-size:11px;color:var(--error);display:flex;gap:.4rem;align-items:flex-start">
             <span style="flex-shrink:0">✕</span><span>${_gcEscape(e.mensagem)}</span>
           </div>`
        ).join('') +
        (p.erros.length > 5 ? `<div style="font-size:11px;color:var(--sub)">... e mais ${p.erros.length - 5} erro(s)</div>` : '') +
        `</div>` : ''

    const avisosHtml = p.avisos.length
      ? `<div style="margin-top:.35rem">` +
        p.avisos.map(a =>
          `<div style="font-size:11px;color:var(--warning);display:flex;gap:.4rem;align-items:flex-start">
             <span style="flex-shrink:0">⚠</span><span>${_gcEscape(a.mensagem)}</span>
           </div>`
        ).join('') +
        `</div>` : ''

    return `
      <div style="padding:.875rem 0;border-bottom:1px solid var(--border);display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:start">
        <div>
          <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem">
            <span style="font-size:13px;font-weight:600">${_gcEscape(cod)}</span>
            <span style="font-size:11px;font-weight:600;padding:.15rem .45rem;border-radius:99px;background:${corBg};color:${cor}">${label}</span>
          </div>
          <div style="font-size:12px;color:var(--sub);display:flex;flex-wrap:wrap;gap:.875rem">
            <span>Filial: <strong>${filial}</strong></span>
            <span>Fornecedor: <strong>${forn}</strong></span>
            <span>Itens: <strong>${itens}</strong></span>
            <span>Data: <strong>${data}</strong></span>
          </div>
          ${errosHtml}
          ${avisosHtml}
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:14px;font-weight:700;color:var(--navy)">${valor}</div>
        </div>
      </div>`
  }).join('')

  container.innerHTML = `<div>${linhas}</div>`
}

// ─── Enviar para ERP ─────────────────────────────────────────────

async function gcEnviarERP() {
  if (!_gcParseado) return
  const validos = _gcParseado.pedidos.filter(p => p.valido && p.pedido)
  if (!validos.length) { _gcAlert('Não há pedidos válidos para enviar.', 'warning'); return }

  const btn = document.getElementById('gc-btn-enviar')
  _gcSetBtnLoading(btn, `Enviando ${validos.length} pedido${validos.length > 1 ? 's' : ''}…`)

  try {
    const resp = await fetch(`${GC_API}/enviar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pedidos: validos.map(p => p.pedido) }),
    })
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ detail: resp.statusText }))
      throw new Error(err.detail || `HTTP ${resp.status}`)
    }
    const resultados = await resp.json()
    _gcMostrarResultado(resultados)
  } catch (err) {
    _gcAlert(`Erro ao enviar pedidos: ${err.message}`, 'error')
    _gcSetBtnLoading(btn, null, 'Enviar para o ERP')
  }
}

function _gcMostrarResultado(resultados) {
  _gcShowStep('resultado')

  const total   = resultados.length
  const sucesso = resultados.filter(r => r.sucesso).length
  const falha   = total - sucesso

  _gcTxt('gc-res-total',   total)
  _gcTxt('gc-res-sucesso', sucesso)
  _gcTxt('gc-res-falha',   falha)

  const valorTotal = (_gcParseado?.pedidos || [])
    .filter(p => p.valido && p.pedido)
    .reduce((s, p) => s + (p.pedido.totalAmountOrder || 0), 0)

  _gcLogRegistrar({
    arquivo:     _gcArquivo?.name || '—',
    qtdEnviados: total,
    qtdSucesso:  sucesso,
    qtdFalha:    falha,
    valorTotal,
  })

  const infoEl = document.getElementById('gc-res-info')
  if (infoEl) {
    if (falha === 0) {
      infoEl.textContent = `Todos os ${total} pedido${total !== 1 ? 's' : ''} foram enviados com sucesso.`
      infoEl.style.color = 'var(--success)'
    } else if (sucesso === 0) {
      infoEl.textContent = `Falha ao enviar todos os ${total} pedidos. Verifique as configurações do ERP.`
      infoEl.style.color = 'var(--error)'
    } else {
      infoEl.textContent = `${sucesso} enviado${sucesso !== 1 ? 's' : ''} com sucesso, ${falha} com falha.`
      infoEl.style.color = 'var(--warning)'
    }
  }

  _gcRenderTabelaResultado(resultados)
}

function _gcRenderTabelaResultado(resultados) {
  const container = document.getElementById('gc-tabela-resultado')
  if (!container) return

  const linhas = resultados.map(r => {
    const cor   = r.sucesso ? 'var(--success)' : 'var(--error)'
    const corBg = r.sucesso ? 'var(--success-bg)' : 'var(--error-bg)'
    const label = r.sucesso ? 'Enviado' : 'Falha'
    const http  = r.status_http ? `HTTP ${r.status_http}` : ''

    return `
      <div style="padding:.875rem 0;border-bottom:1px solid var(--border);display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:center">
        <div>
          <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.25rem">
            <span style="font-size:13px;font-weight:600">${_gcEscape(r.supplierOrderCode)}</span>
            <span style="font-size:11px;font-weight:600;padding:.15rem .45rem;border-radius:99px;background:${corBg};color:${cor}">${label}</span>
            ${http ? `<span style="font-size:11px;color:var(--sub)">${http}</span>` : ''}
          </div>
          <div style="font-size:12px;color:${r.sucesso ? 'var(--sub)' : 'var(--error)'}">
            Filial ${r.branchCode} · ${_gcEscape(r.mensagem)}
          </div>
        </div>
      </div>`
  }).join('')

  container.innerHTML = `<div>${linhas}</div>`
}

// ─── Navegação entre steps ───────────────────────────────────────

function gcVoltarUpload() {
  gcLimparArquivo()
  _gcParseado = null
  _gcShowStep('upload')
}

function gcReiniciar() {
  gcLimparArquivo()
  _gcParseado = null
  _gcShowStep('upload')
}

function _gcShowStep(step) {
  document.getElementById('gc-step-upload')?.style.setProperty('display', step === 'upload' ? '' : 'none')
  document.getElementById('gc-step-validacao')?.style.setProperty('display', step === 'validacao' ? '' : 'none')
  document.getElementById('gc-step-resultado')?.style.setProperty('display', step === 'resultado' ? '' : 'none')
}

// ─── Utilitários ─────────────────────────────────────────────────

function _gcFmtMoeda(v) {
  return 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function _gcFmtDataISO(iso) {
  if (!iso) return '—'
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso
}

function _gcFmtBytes(b) {
  if (b < 1024) return b + ' B'
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB'
  return (b / (1024 * 1024)).toFixed(1) + ' MB'
}

function _gcEscape(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}

function _gcTxt(id, val) {
  const el = document.getElementById(id)
  if (el) el.textContent = val ?? '—'
}

function _gcSetBtnLoading(btn, loadingText, restoreText) {
  if (!btn) return
  if (loadingText) {
    btn._origHtml    = btn.innerHTML
    btn.innerHTML    = `<span style="display:inline-flex;align-items:center;gap:.4rem"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>${loadingText}</span>`
    btn.disabled     = true
    btn.style.opacity = '.7'
    btn.style.cursor  = 'not-allowed'
  } else {
    btn.innerHTML    = btn._origHtml || restoreText || 'OK'
    btn.disabled     = false
    btn.style.opacity = '1'
    btn.style.cursor  = 'pointer'
  }
}

function _gcAlert(msg, type) {
  const colors = { error:'var(--error)', warning:'var(--warning)', info:'var(--info)', success:'var(--success)' }
  const bgs    = { error:'var(--error-bg)', warning:'var(--warning-bg)', info:'var(--info-bg)', success:'var(--success-bg)' }
  const toast  = document.createElement('div')
  toast.style.cssText = `position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;background:${bgs[type]||'var(--info-bg)'};color:${colors[type]||'var(--info)'};border:1px solid ${colors[type]||'var(--info)'};border-radius:8px;padding:.75rem 1rem;font-size:13px;font-weight:500;max-width:360px;box-shadow:var(--shadow-md);line-height:1.4`
  toast.textContent = msg
  document.body.appendChild(toast)
  setTimeout(() => toast.remove(), 5000)
}

// ─── Log de importações ──────────────────────────────────────────

const GC_LOG_KEY     = 'gc_log_importacoes'
const GC_LOG_MAX     = 50   // máximo de entradas mantidas

function _gcLogLoad() {
  try { return JSON.parse(localStorage.getItem(GC_LOG_KEY) || '[]') } catch { return [] }
}

function _gcLogSave(entries) {
  localStorage.setItem(GC_LOG_KEY, JSON.stringify(entries.slice(0, GC_LOG_MAX)))
}

function _gcLogRegistrar({ arquivo, qtdEnviados, qtdSucesso, qtdFalha, valorTotal }) {
  const usuario = (typeof currentUser !== 'undefined' && currentUser?.nome) || 'Desconhecido'
  const entrada = {
    id:          Date.now(),
    usuario,
    arquivo:     arquivo || '—',
    qtdEnviados,
    qtdSucesso,
    qtdFalha,
    valorTotal,
    dataHora:    new Date().toISOString(),
  }
  const entries = _gcLogLoad()
  entries.unshift(entrada)
  _gcLogSave(entries)
  _gcLogRender()
}

function _gcLogRender() {
  const container = document.getElementById('gc-log-lista')
  const countEl   = document.getElementById('gc-log-count')
  if (!container) return

  const entries = _gcLogLoad()

  if (countEl) countEl.textContent = entries.length ? `${entries.length} registro${entries.length > 1 ? 's' : ''}` : ''

  if (!entries.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:2rem 1rem;color:var(--sub)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto .75rem;display:block;opacity:.4"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        <div style="font-size:13px">Nenhuma importação registrada ainda.</div>
      </div>`
    return
  }

  container.innerHTML = entries.map(e => {
    const tudo_ok  = e.qtdFalha === 0
    const tudo_mal = e.qtdSucesso === 0
    const cor      = tudo_ok ? 'var(--success)' : tudo_mal ? 'var(--error)' : 'var(--warning)'
    const corBg    = tudo_ok ? 'var(--success-bg)' : tudo_mal ? 'var(--error-bg)' : 'var(--warning-bg)'
    const label    = tudo_ok ? 'Enviado' : tudo_mal ? 'Falhou' : 'Parcial'

    const dt = new Date(e.dataHora)
    const dtFmt = dt.toLocaleDateString('pt-BR') + ' às ' +
      dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

    return `
      <div style="padding:.875rem 0;border-bottom:1px solid var(--border);display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:center">
        <div>
          <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.3rem;flex-wrap:wrap">
            <span style="font-size:13px;font-weight:600">${_gcEscape(e.usuario)}</span>
            <span style="font-size:11px;font-weight:600;padding:.15rem .45rem;border-radius:99px;background:${corBg};color:${cor}">${label}</span>
          </div>
          <div style="font-size:12px;color:var(--sub);display:flex;flex-wrap:wrap;gap:.875rem">
            <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:2px"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>${dtFmt}</span>
            <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:2px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>${_gcEscape(e.arquivo)}</span>
            <span>${e.qtdEnviados} pedido${e.qtdEnviados !== 1 ? 's' : ''} enviado${e.qtdEnviados !== 1 ? 's' : ''}</span>
            ${e.qtdFalha > 0 ? `<span style="color:var(--error)">${e.qtdFalha} com falha</span>` : ''}
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:14px;font-weight:700;color:var(--navy)">${_gcFmtMoeda(e.valorTotal)}</div>
        </div>
      </div>`
  }).join('')
}

function gcLimparLog() {
  if (!confirm('Limpar todo o histórico de importações?')) return
  localStorage.removeItem(GC_LOG_KEY)
  _gcLogRender()
}

// Inicia no step upload quando a página é aberta
function renderGeradorCompras() {
  _gcShowStep('upload')
  _gcLogRender()
}

// Força download do template .txt via Blob (browsers abrem .txt inline com <a download>)
async function gcDownloadTxt() {
  try {
    const resp = await fetch('assets/templates/TEMPLATE_PEDIDOS.txt')
    if (!resp.ok) throw new Error('Arquivo não encontrado')
    const text = await resp.text()
    const blob = new Blob([text], { type: 'application/octet-stream' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = 'TEMPLATE_PEDIDOS.txt'
    a.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    _gcAlert('Erro ao baixar template: ' + err.message, 'error')
  }
}

// Garante animação do spinner
;(function _gcSpinCSS() {
  if (document.getElementById('gc-spin-style')) return
  const s = document.createElement('style')
  s.id = 'gc-spin-style'
  s.textContent = '@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}'
  document.head.appendChild(s)
})()
