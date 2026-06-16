// ── Vendas State — Constantes e dados mock ──
// Dependências: nenhuma (carregado primeiro)

const _sessInit = JSON.parse(sessionStorage.getItem('adm_user') || 'null')
const _lid = _sessInit?.lojaId || 'default'
const KEYS = {
  cfg:       `vd_${_lid}_config`,
  ind:       `vd_${_lid}_indicadores`,
  vendedores:`vd_${_lid}_vendedores`,
  vendas:    `vd_${_lid}_vendas`,
  loja:      `vd_${_lid}_loja`,
  dezenas:   `vd_${_lid}_dezenas`,
}

const DEFAULT_CFG = {
  nome: _sessInit?.nome || sessionStorage.getItem('pvd_loja') || 'MINHA LOJA',
  razaoSocial: '', codEmp: '', cnpj: '', status: 'Ativo',
  email: '', telefone: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '',
  meta: 120000, anoAnt: 98500, dias: 30,
  inicio: new Date().toISOString().split('T')[0],
  fim: new Date().toISOString().split('T')[0]
}
const DEFAULT_IND = { pa:2.0, tm:480, pares:1.0, meias:2.9, cintos:3.8, bonton:6.3, carteiras:18.0, pastas:100.0, outros:10.0 }
const DEFAULT_VENDEDORES = [
  { id:1, nome:'Lázaro de Macêdo', cond:'Efetivo',    cargo:'Vendedor',             ativo:true,  meta:18500, dias:22, cota1:5550, cota2:6475, cota3:6475 },
  { id:2, nome:'Ivan Grapea',      cond:'Efetivo',    cargo:'Vendedor',             ativo:false, meta:0,     dias:0,  cota1:0,    cota2:0,    cota3:0    },
  { id:3, nome:'Gerson Passos',    cond:'Efetivo',    cargo:'Vendedor Responsável', ativo:true,  meta:24000, dias:22, cota1:7200, cota2:8400, cota3:8400 },
  { id:4, nome:'Flavio Ribeiro',   cond:'Temporário', cargo:'Vendedor',             ativo:true,  meta:15000, dias:22, cota1:4500, cota2:5250, cota3:5250 },
  { id:5, nome:'Pamella Soares',   cond:'Efetiva',    cargo:'Gerente',              ativo:true,  meta:30000, dias:22, cota1:9000, cota2:10500,cota3:10500},
  { id:6, nome:'Tales Cardoso',    cond:'Temporário', cargo:'Subgerente',           ativo:true,  meta:20000, dias:22, cota1:6000, cota2:7000, cota3:7000 },
]
const DEFAULT_DEZENAS = [
  { id:1, dezena:1, meta:0, venda_ano_ant:0, obs:'' },
  { id:2, dezena:2, meta:0, venda_ano_ant:0, obs:'' },
  { id:3, dezena:3, meta:0, venda_ano_ant:0, obs:'' }
]

function load(key, def) { try { return JSON.parse(localStorage.getItem(key)) || def } catch { return def } }
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)) }

let S = {
  cfg:        load(KEYS.cfg,        DEFAULT_CFG),
  ind:        load(KEYS.ind,        DEFAULT_IND),
  vendedores: load(KEYS.vendedores, DEFAULT_VENDEDORES),
  vendas:     load(KEYS.vendas,     {}),
  loja:       load(KEYS.loja,       []),
  dezenas:    load(KEYS.dezenas,    DEFAULT_DEZENAS),
}

// ── Helpers ──
const R   = (v,d=0) => v==null?'—':Number(v).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d})
const BRL = v => v==null?'—':'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
const PCT = v => v==null?'—':R(v,1)+'%'

function progColor(p) { return p>=100?'fill-green':p>=80?'fill-amber':'fill-red' }
function progBadge(p) { return p>=100?'badge-green':p>=80?'badge-amber':'badge-red' }
function todayISO()   { return new Date().toISOString().split('T')[0] }
function fmtDate(s)   { if(!s) return '—'; try { return new Date(s+'T00:00:00').toLocaleDateString('pt-BR') } catch { return s } }
function clamp(v,mn,mx) { return Math.min(mx,Math.max(mn,v)) }

function getVal(id)   { return document.getElementById(id)?.value||'' }
function setVal(id,v) { const el=document.getElementById(id); if(el) el.value=v??'' }
function setText(id,v){ const el=document.getElementById(id); if(el) el.textContent=v??'—' }
function setHTML(id,v){ const el=document.getElementById(id); if(el) el.innerHTML=v||'' }
function fill(id,v)   { setVal(id,v==null?'':v) }

// ── Dezenas colunas ──
const DZ_COLS = [
  { label: 'Vendedor',            fixed: true,  num: false },
  { label: 'Dezena',              fixed: true,  num: false },
  { label: 'Meta',                              num: true  },
  { label: 'Total com site',                    num: true  },
  { label: 'Total atend',                       num: true  },
  { label: 'Total itens',                       num: true  },
  { label: 'P.A',                               num: true  },
  { label: 'T.M',                               num: true  },
  { label: 'Pares',                             num: true  },
  { label: 'Meias',                             num: true  },
  { label: 'Cintos',                            num: true  },
  { label: 'Bonton',                            num: true  },
  { label: 'Carteira',                          num: true  },
  { label: 'Pastas',                            num: true  },
  { label: 'Outros',                            num: true  },
  { label: 'Maior ticket',                      num: true  },
  { label: 'Poderia ter vendido',               num: true  },
  { label: 'Diferença',                         num: true  },
]
let dzVendFilter  = null
let dzHiddenCols  = new Set()

// ── Estado de paginação ──
let _fisflVid  = null
let _fisflPage = 1
let _prdVid    = null
let _prdPage   = 1
let currentVid = null
