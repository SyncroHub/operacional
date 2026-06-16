// ── Vendas Auth — Sessão e autenticação ──
// Dependências: state.js

const SUP_LOJAS_KEY = 'adm_sup_lojas'

// Verificação de sessão
if (!_sessInit || (_sessInit.tipo !== 'loja' && _sessInit.tipo !== 'pdv')) {
  window.location.href = 'login.html'
}

function sair() {
  sessionStorage.removeItem('pvd_loja')
  sessionStorage.removeItem('adm_user')
  localStorage.removeItem('pvd_loja')
  window.location.href = 'login.html'
}

// ── Dados de empresas ──
const EMPRESAS = [
  { codEmp:1,   nome:'LFSP PATIO PAULISTA',       razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0001-00', email:'cnspatiopaulista@cnsonline.com.br',   telefone:'11987143282', cep:'01327-001', logradouro:'TREZE DE MAIO',         numero:'1933',  complemento:'LOJA 1947 LOJA 202',       bairro:'BELA VISTA',    cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
  { codEmp:2,   nome:'LFSP IG CAMPINAS',           razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0002-83', email:'cnsigcampinas@cnsonline.com.br',       telefone:'19983950240', cep:'13092-902', logradouro:'IGUATEMI',              numero:'777',   complemento:'LOJA 04A QUADRA 04 PISO 2',bairro:'VILA BRANDINA',cidade:'CAMPINAS',     uf:'SP', status:'Ativo'   },
  { codEmp:3,   nome:'LFSP ELDORADO',              razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0008-79', email:'cnseldorado@cnsonline.com.br',         telefone:'11981190476', cep:'05402-600', logradouro:'REBOUCAS',              numero:'3970',  complemento:'LOJA 339 PISO 2',          bairro:'PINHEIROS',     cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
  { codEmp:4,   nome:'LFSP MOOCA',                 razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0009-50', email:'cnsmooca@cnsonline.com.br',            telefone:'11981190593', cep:'03126-000', logradouro:'CAPITAO PACHECO E CHAVES',numero:'313',   complemento:'LOJA 1.123 PISO 1',        bairro:'VILA PRUDENTE', cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
  { codEmp:5,   nome:'LFSP PARK SAO CAETANO',      razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0010-93', email:'cnsparksaocaetano@cnsonline.com.br',   telefone:'11983600003', cep:'09531-190', logradouro:'TERRACOTA',             numero:'545',   complemento:'LUC 2072 PISO SUPERIOR',   bairro:'CERAMICA',      cidade:'SAO CAETANO DO SUL', uf:'SP', status:'Ativo' },
  { codEmp:6,   nome:'LFSP BOURBON',               razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0014-17', email:'cnsbourbon@cnsonline.com.br',          telefone:'11932960202', cep:'05005-030', logradouro:'DESEMBARGADOR MORATO',  numero:'500',   complemento:'SUC T034',                 bairro:'PERDIZES',      cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
  { codEmp:7,   nome:'LFSP E-COMMERCE',            razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0011-74', email:'cnsecommerce@cnsonline.com.br',        telefone:'1130819032',  cep:'05092-000', logradouro:'BARTOLOMEU PAES',       numero:'755',   complemento:'',                         bairro:'VILA ANASTACIO',cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
  { codEmp:15,  nome:'LFSP ABC',                   razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0022-27', email:'cnsabc@cnsonline.com.br',              telefone:'11943603596', cep:'09190-210', logradouro:'PEREIRA BARRETO',       numero:'42',    complemento:'LOJA 255 PISO 2',          bairro:'PARAISO',       cidade:'SANTO ANDRE',  uf:'SP', status:'Ativo'   },
  { codEmp:16,  nome:'LFSP TAMBORE',               razaoSocial:'LFSP CALCADOS E ACESSORIOS LTDA', cnpj:'10.326.174/0023-08', email:'cnstambore@cnsonline.com.br',          telefone:'11987700392', cep:'06460-030', logradouro:'PIRACEMA',              numero:'669',   complemento:'LOJA 164/165 PISO TERREO', bairro:'TAMBORE',       cidade:'BARUERI',      uf:'SP', status:'Ativo'   },
  { codEmp:126, nome:'CNS IBIRAPUERA',             razaoSocial:'C.N.S CALCADOS E ACESSORIOS LTDA',cnpj:'17.343.691/0002-00', email:'cnsibirapuera126@cnsonline.com.br',    telefone:'11981190590', cep:'04029-200', logradouro:'IBIRAPUERA',            numero:'3103',  complemento:'LOJA M-112 PISO MOEMA',    bairro:'INDIANOPOLIS',  cidade:'SAO PAULO',    uf:'SP', status:'Ativo'   },
]

const SUPERVISORES_REGIONAIS = [
  { id:4, nome:'Fernando Fonseca', email:'fernando@cnsonline.com.br', lojasIds:[1,2,3,4,5,6,7,8,9,10,11],                          ativo:true },
  { id:5, nome:'Danielli',         email:'danielli@cnsonline.com.br', lojasIds:[12,13,14,15,16,17,18,102,109,111,126],              ativo:true },
  { id:6, nome:'Rodrigo Abbade',   email:'abbade@cnsonline.com.br',   lojasIds:[100,101,105,106,107,108,110,112,123,125,127],        ativo:true },
]

function renderSupRegionalLoja() {
  const el = document.getElementById('cfg-sup-loja-lista')
  if (!el) return
  const sess   = JSON.parse(sessionStorage.getItem('adm_user') || 'null')
  const lojaId = sess?.lojaId ?? null
  if (!lojaId) {
    el.innerHTML = `<p style="font-size:13px;color:var(--sub)">Loja não identificada na sessão.</p>`
    return
  }
  let cfg = {}
  try { cfg = JSON.parse(localStorage.getItem(SUP_LOJAS_KEY) || '{}') } catch { cfg = {} }
  const meusSups = SUPERVISORES_REGIONAIS.filter(s => {
    const ids = Object.prototype.hasOwnProperty.call(cfg, s.email) ? cfg[s.email] : s.lojasIds
    return ids.includes(lojaId)
  })
  if (meusSups.length === 0) {
    el.innerHTML = `<p style="font-size:13px;color:var(--sub)">Nenhum supervisor regional atribuído a esta loja.</p>`
    return
  }
  el.innerHTML = meusSups.map(s => `
    <div style="display:flex;align-items:center;gap:10px;padding:.75rem 0;border-bottom:1px solid var(--border)">
      <div style="width:36px;height:36px;border-radius:50%;background:var(--navy);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <span style="font-size:13px;font-weight:700;color:#fff">${s.nome.charAt(0)}</span>
      </div>
      <div>
        <div style="font-size:13px;font-weight:600;color:var(--navy)">${s.nome}</div>
        <div style="font-size:11px;color:var(--sub)">${s.email}</div>
      </div>
      <span class="badge ${s.ativo?'badge-green':'badge-gray'}" style="font-size:10px;margin-left:auto">${s.ativo?'Ativo':'Inativo'}</span>
    </div>`).join('')
}
