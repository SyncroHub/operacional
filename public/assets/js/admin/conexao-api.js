// ══ Conexão API — TOTVS Moda OAuth2 ════════════════════════════
// Fluxo: OAuth2 Password Grant (grant_type=password)
// Ref:   POST {endpoint} com body application/x-www-form-urlencoded
//
// Campos enviados: grant_type, client_id, client_secret, username, password
// Resposta:        { access_token, token_type, expires_in, ... }

const _TOTVS_KEY = 'totvs_config'

const _TOTVS_MODULOS = [
  { key: 'vendas',     label: 'Vendas',      desc: 'Pedidos, faturamento e histórico de vendas.',    icon: 'M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z' },
  { key: 'estoque',    label: 'Estoque',     desc: 'Saldo, movimentações e grade de produtos.',       icon: 'M20 7l-8-4-8 4m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { key: 'clientes',   label: 'Clientes',    desc: 'Cadastro de clientes e histórico de compras.',    icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm4 10v-2a4 4 0 0 0-3-3.87' },
  { key: 'produtos',   label: 'Produtos',    desc: 'Cadastro, grades, variações e tabelas de preço.', icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0' },
  { key: 'financeiro', label: 'Financeiro',  desc: 'Títulos a pagar, a receber e inadimplência.',     icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
  { key: 'vendedores', label: 'Vendedores',  desc: 'Cadastro, hierarquia e metas por vendedor.',      icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
]

// ── Persistência ─────────────────────────────────────────────

function _totvsLoad() {
  try { return JSON.parse(localStorage.getItem(_TOTVS_KEY) || '{}') } catch { return {} }
}

function _totvsSave(cfg) {
  localStorage.setItem(_TOTVS_KEY, JSON.stringify(cfg))
}

// ── Render principal ──────────────────────────────────────────

function renderConexaoApi() {
  const cfg = _totvsLoad()
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.value = v || '' }

  set('totvs-endpoint',      cfg.endpoint)
  set('totvs-client-id',     cfg.clientId)
  set('totvs-client-secret', cfg.clientSecret)
  set('totvs-username',      cfg.username)
  set('totvs-password',      cfg.password)

  _totvsAtualizarStatus(cfg.status || 'desconectado', cfg.statusMsg || '', cfg)
  _totvsRenderModulos(cfg)
  _totvsAtualizarPreview()

  // Atualiza preview em tempo real
  ;['totvs-endpoint','totvs-client-id','totvs-client-secret','totvs-username','totvs-password']
    .forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener('input', _totvsAtualizarPreview) })
}

// ── Preview da requisição ─────────────────────────────────────

function _totvsAtualizarPreview() {
  const el = document.getElementById('api-request-preview')
  if (!el) return
  const ep  = document.getElementById('totvs-endpoint')?.value.trim()      || '{endpoint}'
  const cid = document.getElementById('totvs-client-id')?.value.trim()     || '{client_id}'
  const cs  = document.getElementById('totvs-client-secret')?.value.trim() || '{client_secret}'
  const usr = document.getElementById('totvs-username')?.value.trim()      || '{username}'
  const hpw = !!(document.getElementById('totvs-password')?.value)

  el.textContent =
`POST ${ep}
Content-Type: application/x-www-form-urlencoded

grant_type=password
&client_id=${cid}
&client_secret=${_mascarar(cs)}
&username=${usr}
&password=${hpw ? '••••••••' : '{password}'}`
}

function _mascarar(v) {
  if (!v || v.startsWith('{')) return v
  if (v.length <= 6) return '••••••'
  return v.slice(0, 3) + '••••' + v.slice(-2)
}

// ── Status visual ─────────────────────────────────────────────

function _totvsAtualizarStatus(status, msg, cfg) {
  const badge     = document.getElementById('api-status-badge')
  const dot       = document.getElementById('api-status-dot')
  const msgEl     = document.getElementById('api-status-msg')
  const bar       = document.getElementById('api-status-bar')
  const tokenInfo = document.getElementById('api-token-info')
  const tokenDisp = document.getElementById('api-token-display')
  const tokenExp  = document.getElementById('api-token-exp')

  const map = {
    conectado: {
      badgeCls: 'badge-green', badgeLabel: 'Conectado',
      dot: 'var(--green)', bg: 'rgba(45,191,126,.06)', border: 'rgba(45,191,126,.25)',
      texto: msg || 'Autenticação OAuth2 bem-sucedida.',
    },
    erro: {
      badgeCls: 'badge-coral', badgeLabel: 'Erro',
      dot: 'var(--coral)', bg: 'rgba(240,106,106,.06)', border: 'rgba(240,106,106,.25)',
      texto: msg || 'Falha na autenticação.',
    },
    carregando: {
      badgeCls: 'badge-amber', badgeLabel: 'Conectando…',
      dot: 'var(--amber)', bg: 'rgba(245,158,11,.06)', border: 'rgba(245,158,11,.25)',
      texto: 'Obtendo token OAuth2… aguarde.',
    },
    desconectado: {
      badgeCls: 'badge-gray', badgeLabel: 'Desconectado',
      dot: 'var(--neutral-300)', bg: 'var(--neutral-50)', border: 'var(--border)',
      texto: 'Preencha as credenciais abaixo e clique em Conectar.',
    },
  }

  const s = map[status] || map.desconectado

  if (badge) { badge.className = 'badge ' + s.badgeCls; badge.textContent = s.badgeLabel }
  if (dot)   dot.style.background = s.dot
  if (msgEl) msgEl.textContent = s.texto
  if (bar)   { bar.style.background = s.bg; bar.style.borderColor = s.border }

  // Exibe ou oculta seção do token
  if (tokenInfo && tokenDisp && tokenExp) {
    if (status === 'conectado' && cfg?.token) {
      tokenInfo.style.display = 'block'
      tokenDisp.textContent = cfg.token

      if (cfg.tokenAt && cfg.expiresIn) {
        const exp  = new Date(new Date(cfg.tokenAt).getTime() + cfg.expiresIn * 1000)
        const diff = Math.round((exp - new Date()) / 60000)
        if (diff > 0) {
          tokenExp.textContent = `Expira em ${diff} min · Token Type: ${cfg.tokenType || 'Bearer'}`
          tokenExp.style.color = 'var(--sub)'
        } else {
          tokenExp.textContent = 'Token expirado — clique em Conectar para renovar.'
          tokenExp.style.color = 'var(--coral)'
        }
      } else {
        tokenExp.textContent = `Token Type: ${cfg.tokenType || 'Bearer'}`
        tokenExp.style.color = 'var(--sub)'
      }
    } else {
      tokenInfo.style.display = 'none'
    }
  }
}

// ── Módulos ───────────────────────────────────────────────────

function _totvsRenderModulos(cfg) {
  const wrap = document.getElementById('totvs-modulos-list')
  if (!wrap) return
  const ativos = cfg.modulos || {}

  wrap.innerHTML = _TOTVS_MODULOS.map(m => {
    const on = !!ativos[m.key]
    return `
    <label style="display:flex;align-items:center;gap:14px;padding:12px 14px;
      border:1.5px solid ${on ? 'rgba(45,191,126,.35)' : 'var(--border)'};
      background:${on ? 'rgba(45,191,126,.04)' : 'var(--white)'};
      border-radius:9px;cursor:pointer;transition:border-color .15s,background .15s">
      <input type="checkbox" onchange="_totvsToggleModulo('${m.key}',this.checked)" ${on ? 'checked' : ''}
        style="width:15px;height:15px;accent-color:var(--green);cursor:pointer;flex-shrink:0"/>
      <div style="width:34px;height:34px;border-radius:8px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
        background:${on ? 'rgba(45,191,126,.10)' : 'var(--neutral-100)'}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="${on ? 'var(--green)' : 'var(--sub)'}"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="${m.icon}"/>
        </svg>
      </div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:600;color:var(--text)">${m.label}</div>
        <div style="font-size:12px;color:var(--sub);margin-top:1px">${m.desc}</div>
      </div>
      ${on ? '<span class="badge badge-green" style="font-size:10px;flex-shrink:0">Ativo</span>' : ''}
    </label>`
  }).join('')
}

function _totvsToggleModulo(key, checked) {
  const cfg = _totvsLoad()
  if (!cfg.modulos) cfg.modulos = {}
  cfg.modulos[key] = checked
  _totvsSave(cfg)
  _totvsRenderModulos(cfg)
  const label = _TOTVS_MODULOS.find(m => m.key === key)?.label || key
  toast(`Módulo "${label}" ${checked ? 'habilitado' : 'desabilitado'}.`)
}

// ── Salvar configuração ───────────────────────────────────────

function salvarConfigTotvs() {
  if (typeof userCan === 'function' && !userCan('conexao_api_editar'))
    return toast('Sem permissão para editar a conexão.')

  const endpoint     = (document.getElementById('totvs-endpoint')?.value      || '').trim()
  const clientId     = (document.getElementById('totvs-client-id')?.value     || '').trim()
  const clientSecret = (document.getElementById('totvs-client-secret')?.value || '').trim()
  const username     = (document.getElementById('totvs-username')?.value      || '').trim()
  const password     =  document.getElementById('totvs-password')?.value      || ''

  if (!endpoint) return toast('Informe o endpoint de autenticação.')
  if (!clientId) return toast('Informe o client_id.')

  const cfg = _totvsLoad()
  Object.assign(cfg, { endpoint, clientId, clientSecret, username, password })
  _totvsSave(cfg)
  toast('Configuração salva.')
  if (typeof registrarLog === 'function') registrarLog('Configuração da API TOTVS Moda salva.')
}

// ── Conectar — fetch real OAuth2 ──────────────────────────────

async function testarConexaoTotvs() {
  const endpoint     = (document.getElementById('totvs-endpoint')?.value      || '').trim()
  const clientId     = (document.getElementById('totvs-client-id')?.value     || '').trim()
  const clientSecret = (document.getElementById('totvs-client-secret')?.value || '').trim()
  const username     = (document.getElementById('totvs-username')?.value      || '').trim()
  const password     =  document.getElementById('totvs-password')?.value      || ''

  if (!endpoint)     return toast('Informe o endpoint de autenticação.')
  if (!clientId)     return toast('Informe o client_id.')
  if (!clientSecret) return toast('Informe o client_secret.')
  if (!username)     return toast('Informe o username.')
  if (!password)     return toast('Informe o password.')

  // Estado de carregamento
  _totvsAtualizarStatus('carregando', '', {})
  const btn = document.getElementById('btn-testar-totvs')
  if (btn) { btn.disabled = true; btn.innerHTML = 'Conectando…' }

  try {
    const body = new URLSearchParams({
      grant_type:    'password',
      client_id:     clientId,
      client_secret: clientSecret,
      username,
      password,
    })

    const res = await fetch(endpoint, {
      method:  'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body:    body.toString(),
    })

    // Lê corpo mesmo em erro para capturar mensagem do servidor TOTVS
    const text = await res.text()
    let data
    try { data = JSON.parse(text) } catch { data = { error_description: text || `HTTP ${res.status}` } }

    if (!res.ok) {
      const errMsg = data?.error_description || data?.error_message || data?.error || `HTTP ${res.status}`
      throw new Error(errMsg)
    }

    if (!data?.access_token) {
      throw new Error('Resposta sem access_token. Verifique as credenciais e o endpoint.')
    }

    // Persiste credenciais + token
    const cfg = _totvsLoad()
    Object.assign(cfg, {
      endpoint, clientId, clientSecret, username, password,
      token:     data.access_token,
      tokenType: data.token_type  || 'Bearer',
      expiresIn: data.expires_in  || null,
      tokenAt:   new Date().toISOString(),
      status:    'conectado',
      statusMsg: `Autenticado em ${new Date().toLocaleString('pt-BR')}`,
    })
    _totvsSave(cfg)

    _totvsAtualizarStatus('conectado', cfg.statusMsg, cfg)
    toast('Token OAuth2 obtido com sucesso!')
    if (typeof registrarLog === 'function')
      registrarLog('Conexão API TOTVS Moda: autenticação OAuth2 bem-sucedida.')

  } catch (err) {
    const isCors = err instanceof TypeError &&
      (err.message === 'Failed to fetch' || err.message.includes('NetworkError') || err.message.includes('CORS'))
    const msg = isCors
      ? 'Erro de CORS: o servidor TOTVS precisa liberar esta origem. Acesse via rede interna ou configure um proxy reverso.'
      : err.message

    const cfg = _totvsLoad()
    cfg.status    = 'erro'
    cfg.statusMsg = msg
    cfg.token     = ''
    _totvsSave(cfg)

    _totvsAtualizarStatus('erro', msg, cfg)
    toast('Falha na autenticação.')
    if (typeof registrarLog === 'function')
      registrarLog('Conexão API TOTVS Moda: erro — ' + msg)

  } finally {
    if (btn) {
      btn.disabled = false
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg> Conectar`
    }
  }
}

// ── Utilitários ───────────────────────────────────────────────

function copiarToken() {
  const cfg = _totvsLoad()
  if (!cfg.token) return toast('Nenhum token disponível para copiar.')
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(cfg.token)
      .then(() => toast('Token copiado para a área de transferência.'))
      .catch(() => _copiarFallback(cfg.token))
  } else {
    _copiarFallback(cfg.token)
  }
}

function _copiarFallback(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy'); toast('Token copiado.') }
  catch { toast('Não foi possível copiar automaticamente.') }
  document.body.removeChild(ta)
}

function toggleApiPw(inputId) {
  const input = document.getElementById(inputId)
  if (!input) return
  input.type = input.type === 'password' ? 'text' : 'password'
}
