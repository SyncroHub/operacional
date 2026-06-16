// ── Financeiro — Contas a Pagar/Receber, Caixa, Saldo Banco ──
// Dependências: state.js (BRL, fmtDate, setText)

const CONTAS_PAGAR = [
  { id:1,  duplicata:'NF-004521', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-02', vencimento:'2026-06-02', valor:12480.00,  status:'vencido'  },
  { id:2,  duplicata:'NF-004522', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-02', vencimento:'2026-07-02', valor:12480.00,  status:'a_vencer' },
  { id:3,  duplicata:'NF-004523', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-02', vencimento:'2026-08-02', valor:12480.00,  status:'a_vencer' },
  { id:4,  duplicata:'NF-007831', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-10', vencimento:'2026-06-10', valor:8950.00,   status:'a_vencer' },
  { id:5,  duplicata:'NF-007832', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-10', vencimento:'2026-07-10', valor:8950.00,   status:'a_vencer' },
  { id:6,  duplicata:'NF-002310', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO', emissao:'2026-04-28', vencimento:'2026-05-28', valor:1840.50,   status:'vencido'  },
  { id:7,  duplicata:'NF-002311', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO', emissao:'2026-05-20', vencimento:'2026-06-20', valor:1840.50,   status:'a_vencer' },
  { id:8,  duplicata:'NF-009145', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-15', vencimento:'2026-06-15', valor:14200.00,  status:'a_vencer' },
  { id:9,  duplicata:'NF-009146', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-15', vencimento:'2026-07-15', valor:14200.00,  status:'a_vencer' },
  { id:10, duplicata:'NF-009147', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-15', vencimento:'2026-08-15', valor:14200.00,  status:'a_vencer' },
  { id:11, duplicata:'NF-001188', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',              emissao:'2026-04-30', vencimento:'2026-05-15', valor:980.00,    status:'pago'     },
  { id:12, duplicata:'NF-001189', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',              emissao:'2026-05-31', vencimento:'2026-06-15', valor:1120.00,   status:'a_vencer' },
  { id:13, duplicata:'NF-007833', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-04-10', vencimento:'2026-05-10', valor:7650.00,   status:'vencido'  },
  { id:14, duplicata:'NF-004520', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-04-02', vencimento:'2026-05-02', valor:11900.00,  status:'pago'     },
  { id:15, duplicata:'NF-009144', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-04-15', vencimento:'2026-05-15', valor:13500.00,  status:'pago'     },
  { id:16, duplicata:'NF-002312', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO', emissao:'2026-06-01', vencimento:'2026-07-01', valor:1840.50,   status:'a_vencer' },
  { id:17, duplicata:'NF-001190', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',              emissao:'2026-06-10', vencimento:'2026-06-25', valor:980.00,    status:'a_vencer' },
  { id:18, duplicata:'NF-004524', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-02', vencimento:'2026-09-02', valor:12480.00,  status:'a_vencer' },
  { id:19, duplicata:'NF-007834', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-10', vencimento:'2026-08-10', valor:8950.00,   status:'a_vencer' },
  { id:20, duplicata:'NF-009148', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',      emissao:'2026-05-15', vencimento:'2026-09-15', valor:14200.00,  status:'a_vencer' },
]

const CONTAS_RECEBER = [
  { id:1,  empresa:'LFSP PATIO PAULISTA',   fatura:'FAT-10021', parcela:'1/1', codCliente:'C-8801', dsCliente:'CIELO — VISA CRÉDITO',      documento:'Cartão de Crédito', emissao:'2026-05-26', vencimento:'2026-06-02', valor:28400.00, status:'a_vencer' },
  { id:2,  empresa:'LFSP IG CAMPINAS',      fatura:'FAT-10022', parcela:'1/1', codCliente:'C-8802', dsCliente:'REDE — MASTERCARD CRÉDITO', documento:'Cartão de Crédito', emissao:'2026-05-26', vencimento:'2026-06-05', valor:19870.00, status:'a_vencer' },
  { id:3,  empresa:'LFSP ELDORADO',         fatura:'FAT-10025', parcela:'1/1', codCliente:'C-8803', dsCliente:'CIELO — ELO CRÉDITO',       documento:'Cartão de Crédito', emissao:'2026-05-26', vencimento:'2026-06-08', valor:8340.00,  status:'a_vencer' },
  { id:4,  empresa:'LFSP MOOCA',            fatura:'FAT-10026', parcela:'1/1', codCliente:'C-8804', dsCliente:'CIELO — VISA DÉBITO',       documento:'Cartão de Débito',  emissao:'2026-06-01', vencimento:'2026-06-03', valor:4210.00,  status:'a_vencer' },
  { id:5,  empresa:'LFSP BOURBON',          fatura:'FAT-10027', parcela:'1/1', codCliente:'C-8805', dsCliente:'GETNET — MASTERCARD DÉB.',  documento:'Cartão de Débito',  emissao:'2026-06-01', vencimento:'2026-06-03', valor:3180.00,  status:'a_vencer' },
  { id:6,  empresa:'LFSP PATIO PAULISTA',   fatura:'FAT-10023', parcela:'1/3', codCliente:'C-1042', dsCliente:'Ana Paula Ferreira',        documento:'Boleto',            emissao:'2026-05-10', vencimento:'2026-06-10', valor:480.00,   status:'a_vencer' },
  { id:7,  empresa:'LFSP PATIO PAULISTA',   fatura:'FAT-10023', parcela:'2/3', codCliente:'C-1042', dsCliente:'Ana Paula Ferreira',        documento:'Boleto',            emissao:'2026-05-10', vencimento:'2026-07-10', valor:480.00,   status:'a_vencer' },
  { id:8,  empresa:'LFSP PATIO PAULISTA',   fatura:'FAT-10023', parcela:'3/3', codCliente:'C-1042', dsCliente:'Ana Paula Ferreira',        documento:'Boleto',            emissao:'2026-05-10', vencimento:'2026-08-10', valor:480.00,   status:'a_vencer' },
  { id:9,  empresa:'LFSP ELDORADO',         fatura:'FAT-10028', parcela:'1/2', codCliente:'C-2317', dsCliente:'Carlos Mendes',             documento:'Boleto',            emissao:'2026-05-15', vencimento:'2026-06-15', valor:360.00,   status:'a_vencer' },
  { id:10, empresa:'LFSP ELDORADO',         fatura:'FAT-10028', parcela:'2/2', codCliente:'C-2317', dsCliente:'Carlos Mendes',             documento:'Boleto',            emissao:'2026-05-15', vencimento:'2026-07-15', valor:360.00,   status:'a_vencer' },
  { id:11, empresa:'LFSP IG CAMPINAS',      fatura:'FAT-09998', parcela:'1/1', codCliente:'C-0891', dsCliente:'Roberta Lima',              documento:'Boleto',            emissao:'2026-04-10', vencimento:'2026-05-10', valor:720.00,   status:'pago'     },
  { id:12, empresa:'LFSP JARDIM SUL',       fatura:'FAT-10024', parcela:'1/1', codCliente:'C-9001', dsCliente:'PIX — Transferência',       documento:'PIX',               emissao:'2026-06-02', vencimento:'2026-06-02', valor:9120.00,  status:'pago'     },
  { id:13, empresa:'LFSP TAMBORE',          fatura:'FAT-10029', parcela:'1/1', codCliente:'C-9002', dsCliente:'PIX — Transferência',       documento:'PIX',               emissao:'2026-06-03', vencimento:'2026-06-03', valor:6540.00,  status:'a_vencer' },
  { id:14, empresa:'LFSP MOOCA',            fatura:'FAT-10030', parcela:'1/4', codCliente:'C-3154', dsCliente:'Fernanda Costa',            documento:'Crediário',         emissao:'2026-05-05', vencimento:'2026-06-05', valor:310.00,   status:'a_vencer' },
  { id:15, empresa:'LFSP MOOCA',            fatura:'FAT-10030', parcela:'2/4', codCliente:'C-3154', dsCliente:'Fernanda Costa',            documento:'Crediário',         emissao:'2026-05-05', vencimento:'2026-07-05', valor:310.00,   status:'a_vencer' },
  { id:16, empresa:'LFSP MOOCA',            fatura:'FAT-10030', parcela:'3/4', codCliente:'C-3154', dsCliente:'Fernanda Costa',            documento:'Crediário',         emissao:'2026-05-05', vencimento:'2026-08-05', valor:310.00,   status:'a_vencer' },
  { id:17, empresa:'LFSP MOOCA',            fatura:'FAT-10030', parcela:'4/4', codCliente:'C-3154', dsCliente:'Fernanda Costa',            documento:'Crediário',         emissao:'2026-05-05', vencimento:'2026-09-05', valor:310.00,   status:'a_vencer' },
  { id:18, empresa:'LFSP PARK SAO CAETANO', fatura:'FAT-10031', parcela:'1/3', codCliente:'C-4420', dsCliente:'Ricardo Alves',             documento:'Crediário',         emissao:'2026-05-12', vencimento:'2026-06-12', valor:280.00,   status:'a_vencer' },
  { id:19, empresa:'LFSP PARK SAO CAETANO', fatura:'FAT-10031', parcela:'2/3', codCliente:'C-4420', dsCliente:'Ricardo Alves',             documento:'Crediário',         emissao:'2026-05-12', vencimento:'2026-07-12', valor:280.00,   status:'a_vencer' },
  { id:20, empresa:'LFSP PARK SAO CAETANO', fatura:'FAT-10031', parcela:'3/3', codCliente:'C-4420', dsCliente:'Ricardo Alves',             documento:'Crediário',         emissao:'2026-05-12', vencimento:'2026-08-12', valor:280.00,   status:'a_vencer' },
]

const SALDOS_BANCO = [
  { id:1, empresa:'LFSP PATIO PAULISTA',   cnpj:'12.345.678/0001-01', banco:'Bradesco',  agencia:'1234-5', conta:'00012345-6', saldo:48320.00,  tipo:'CC', dataRef:'2026-06-10' },
  { id:2, empresa:'LFSP IG CAMPINAS',      cnpj:'12.345.678/0002-92', banco:'Itaú',      agencia:'0892-1', conta:'00098712-3', saldo:22150.50,  tipo:'CC', dataRef:'2026-06-10' },
  { id:3, empresa:'LFSP ELDORADO',         cnpj:'12.345.678/0003-73', banco:'Santander', agencia:'3310-0', conta:'00043210-9', saldo:15480.00,  tipo:'CC', dataRef:'2026-06-10' },
  { id:4, empresa:'LFSP MOOCA',            cnpj:'12.345.678/0004-54', banco:'Bradesco',  agencia:'1234-5', conta:'00056781-2', saldo:31240.75,  tipo:'CC', dataRef:'2026-06-10' },
  { id:5, empresa:'LFSP PARK SAO CAETANO', cnpj:'12.345.678/0005-35', banco:'Caixa',     agencia:'0047-3', conta:'00011223-4', saldo:9870.00,   tipo:'CC', dataRef:'2026-06-10' },
  { id:6, empresa:'LFSP BOURBON',          cnpj:'12.345.678/0006-16', banco:'Itaú',      agencia:'0892-1', conta:'00112334-5', saldo:18650.20,  tipo:'CC', dataRef:'2026-06-10' },
  { id:7, empresa:'LFSP E-COMMERCE',       cnpj:'12.345.678/0007-07', banco:'Bradesco',  agencia:'1234-5', conta:'00098123-7', saldo:54320.00,  tipo:'CC', dataRef:'2026-06-10' },
]

const LANCTOS_CAIXA_LOJA = [
  { id:1,  branchCode:1,  loja:'PATIO PAULISTA',      duplicateCode:21774, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',       entryDate:'2026-04-06', duplicateValue:74.95,  feesValue:0,    discountValue:0,    paidValue:74.95,  expenseName:'DESPESAS DE LOJA',           costCenterCode:1,  userInclusionName:'GERENTE PATIO PAULISTA'      },
  { id:2,  branchCode:1,  loja:'PATIO PAULISTA',      duplicateCode:21775, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',    entryDate:'2026-04-08', duplicateValue:132.40, feesValue:0,    discountValue:0,    paidValue:132.40, expenseName:'MATERIAL DE ESCRITÓRIO',     costCenterCode:1,  userInclusionName:'GERENTE PATIO PAULISTA'      },
  { id:3,  branchCode:1,  loja:'PATIO PAULISTA',      duplicateCode:21801, supplierName:'ECT EMPRESA CORREIOS E TELEGRAFOS',          entryDate:'2026-04-15', duplicateValue:28.50,  feesValue:0,    discountValue:0,    paidValue:28.50,  expenseName:'FRETES E CORREIOS',          costCenterCode:1,  userInclusionName:'GERENTE PATIO PAULISTA'      },
  { id:4,  branchCode:2,  loja:'IG CAMPINAS',         duplicateCode:19230, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            entryDate:'2026-04-05', duplicateValue:118.00, feesValue:0,    discountValue:5.00, paidValue:113.00, expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:2,  userInclusionName:'GERENTE IG CAMPINAS'         },
  { id:5,  branchCode:2,  loja:'IG CAMPINAS',         duplicateCode:19248, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',         entryDate:'2026-04-12', duplicateValue:62.80,  feesValue:0,    discountValue:0,    paidValue:62.80,  expenseName:'DESPESAS DE LOJA',           costCenterCode:2,  userInclusionName:'GERENTE IG CAMPINAS'         },
  { id:6,  branchCode:3,  loja:'ELDORADO',            duplicateCode:33541, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',        entryDate:'2026-04-03', duplicateValue:215.60, feesValue:0,    discountValue:0,    paidValue:215.60, expenseName:'EMBALAGENS E SACOLAS',       costCenterCode:3,  userInclusionName:'GERENTE ELDORADO'            },
  { id:7,  branchCode:3,  loja:'ELDORADO',            duplicateCode:33562, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',     entryDate:'2026-04-10', duplicateValue:89.90,  feesValue:0,    discountValue:0,    paidValue:89.90,  expenseName:'MATERIAL DE ESCRITÓRIO',     costCenterCode:3,  userInclusionName:'GERENTE ELDORADO'            },
  { id:8,  branchCode:3,  loja:'ELDORADO',            duplicateCode:33580, supplierName:'TECNIC MANUTENCAO E SERVICOS ME',            entryDate:'2026-04-18', duplicateValue:340.00, feesValue:0,    discountValue:0,    paidValue:340.00, expenseName:'MANUTENÇÃO DE EQUIPAMENTOS', costCenterCode:3,  userInclusionName:'GERENTE ELDORADO'            },
  { id:9,  branchCode:4,  loja:'MOOCA',               duplicateCode:17610, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            entryDate:'2026-04-07', duplicateValue:95.50,  feesValue:0,    discountValue:0,    paidValue:95.50,  expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:4,  userInclusionName:'GERENTE MOOCA'               },
  { id:10, branchCode:4,  loja:'MOOCA',               duplicateCode:17625, supplierName:'ECT EMPRESA CORREIOS E TELEGRAFOS',          entryDate:'2026-04-14', duplicateValue:19.80,  feesValue:1.20, discountValue:0,    paidValue:21.00,  expenseName:'FRETES E CORREIOS',          costCenterCode:4,  userInclusionName:'GERENTE MOOCA'               },
  { id:11, branchCode:5,  loja:'PARK SAO CAETANO',    duplicateCode:24880, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',         entryDate:'2026-04-06', duplicateValue:68.00,  feesValue:0,    discountValue:0,    paidValue:68.00,  expenseName:'DESPESAS DE LOJA',           costCenterCode:5,  userInclusionName:'GERENTE PARK SAO CAETANO'    },
  { id:12, branchCode:5,  loja:'PARK SAO CAETANO',    duplicateCode:24901, supplierName:'LIQUIGAS DISTRIBUIDORA SA',                  entryDate:'2026-04-20', duplicateValue:54.30,  feesValue:0,    discountValue:0,    paidValue:54.30,  expenseName:'GÁS E COMBUSTÍVEIS',         costCenterCode:5,  userInclusionName:'GERENTE PARK SAO CAETANO'    },
  { id:13, branchCode:6,  loja:'BOURBON',             duplicateCode:28310, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',        entryDate:'2026-04-09', duplicateValue:188.40, feesValue:0,    discountValue:8.40, paidValue:180.00, expenseName:'EMBALAGENS E SACOLAS',       costCenterCode:6,  userInclusionName:'GERENTE BOURBON'             },
  { id:14, branchCode:6,  loja:'BOURBON',             duplicateCode:28335, supplierName:'TECNIC MANUTENCAO E SERVICOS ME',            entryDate:'2026-04-16', duplicateValue:280.00, feesValue:0,    discountValue:0,    paidValue:280.00, expenseName:'MANUTENÇÃO DE EQUIPAMENTOS', costCenterCode:6,  userInclusionName:'GERENTE BOURBON'             },
  { id:15, branchCode:8,  loja:'OUTLET GR SAO PAULO', duplicateCode:10512, supplierName:'PARK ESTACIONAMENTOS LTDA',                  entryDate:'2026-04-11', duplicateValue:45.00,  feesValue:0,    discountValue:0,    paidValue:45.00,  expenseName:'ESTACIONAMENTO E TRANSPORTE',costCenterCode:8,  userInclusionName:'GERENTE OUTLET GR SAO PAULO' },
  { id:16, branchCode:8,  loja:'OUTLET GR SAO PAULO', duplicateCode:10528, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',     entryDate:'2026-04-22', duplicateValue:76.80,  feesValue:0,    discountValue:0,    paidValue:76.80,  expenseName:'MATERIAL DE ESCRITÓRIO',     costCenterCode:8,  userInclusionName:'GERENTE OUTLET GR SAO PAULO' },
  { id:17, branchCode:9,  loja:'OUTLET CATARINA',     duplicateCode:11240, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            entryDate:'2026-04-04', duplicateValue:82.00,  feesValue:0,    discountValue:0,    paidValue:82.00,  expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:9,  userInclusionName:'GERENTE OUTLET CATARINA'     },
  { id:18, branchCode:9,  loja:'OUTLET CATARINA',     duplicateCode:11258, supplierName:'LIQUIGAS DISTRIBUIDORA SA',                  entryDate:'2026-04-17', duplicateValue:48.70,  feesValue:0,    discountValue:0,    paidValue:48.70,  expenseName:'GÁS E COMBUSTÍVEIS',         costCenterCode:9,  userInclusionName:'GERENTE OUTLET CATARINA'     },
  { id:19, branchCode:10, loja:'JARDIM SUL',           duplicateCode:15890, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',        entryDate:'2026-04-06', duplicateValue:71.00,  feesValue:0,    discountValue:0,    paidValue:71.00,  expenseName:'DESPESAS DE LOJA',           costCenterCode:10, userInclusionName:'GERENTE JARDIM SUL'          },
  { id:20, branchCode:10, loja:'JARDIM SUL',           duplicateCode:15904, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',       entryDate:'2026-04-23', duplicateValue:164.20, feesValue:0,    discountValue:4.20, paidValue:160.00, expenseName:'EMBALAGENS E SACOLAS',       costCenterCode:10, userInclusionName:'GERENTE JARDIM SUL'          },
]

// ── Paginação ──
var _finPagarPage    = 1
var _finPagarPerPg   = 15
var _recPage         = 1
var _recPerPg        = 15

function _finPagarGoPage(p) { _finPagarPage = p; renderFinanceiro(true) }
function _recGoPage(p)       { _recPage = p; renderReceber(true) }

function _finPaginator(page, totalPages, goFn) {
  var btnS = function(active) {
    return 'style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid ' +
      (active ? 'var(--navy)' : 'var(--border)') +
      ';background:' + (active ? 'var(--navy)' : 'transparent') +
      ';color:' + (active ? '#fff' : 'var(--sub)') +
      ';font-family:inherit;font-size:12px;font-weight:600;cursor:' + (active ? 'default' : 'pointer') + '"'
  }
  var navS = function(off) {
    return 'style="min-width:28px;height:28px;padding:0 6px;border-radius:6px;border:1.5px solid var(--border);background:transparent;color:' +
      (off ? 'rgba(108,117,125,.35)' : 'var(--sub)') +
      ';font-family:inherit;font-size:13px;cursor:' + (off ? 'default' : 'pointer') +
      ';pointer-events:' + (off ? 'none' : 'auto') + '"'
  }
  var pg = '<button ' + navS(page === 1) + ' onclick="' + goFn + '(' + (page - 1) + ')">‹</button>'
  var s = Math.max(1, page - 2), e = Math.min(totalPages, s + 4); s = Math.max(1, e - 4)
  if (s > 1) pg += '<button ' + btnS(false) + ' onclick="' + goFn + '(1)">1</button>' + (s > 2 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : '')
  for (var i = s; i <= e; i++) pg += '<button ' + btnS(i === page) + ' onclick="' + goFn + '(' + i + ')">' + i + '</button>'
  if (e < totalPages) pg += (e < totalPages - 1 ? '<span style="color:var(--sub);font-size:12px;padding:0 2px">…</span>' : '') + '<button ' + btnS(false) + ' onclick="' + goFn + '(' + totalPages + ')">' + totalPages + '</button>'
  pg += '<button ' + navS(page === totalPages) + ' onclick="' + goFn + '(' + (page + 1) + ')">›</button>'
  return pg
}

// ── Tab switcher ──
function finTab(painel, btn) {
  ['pagar','receber','caixa','saldo'].forEach(function(p) {
    var el = document.getElementById('fin-panel-' + p)
    if (el) el.style.display = p === painel ? '' : 'none'
  })
  document.querySelectorAll('#finTabs .btn').forEach(function(t) {
    t.classList.remove('btn-primary'); t.classList.add('btn-ghost')
  })
  if (btn) { btn.classList.remove('btn-ghost'); btn.classList.add('btn-primary') }
  if (painel === 'pagar')   renderFinanceiro()
  if (painel === 'receber') renderReceber()
  if (painel === 'caixa')   renderCaixaLoja()
  if (painel === 'saldo')   renderSaldo()
}

// ── Contas a Pagar ──
function renderFinanceiro(keepPage) {
  if (!keepPage) _finPagarPage = 1
  var busca   = ((document.getElementById('fin-busca') || {}).value || '').toLowerCase()
  var filtSt  = (document.getElementById('fin-filtro-status') || {}).value || ''
  var ordenar = (document.getElementById('fin-ordenar') || {}).value || 'venc-asc'

  function _st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v }

  var pagarAberto = CONTAS_PAGAR.filter(function(c) { return c.status !== 'pago' })
  var totalPagar  = pagarAberto.reduce(function(s, c) { return s + c.valor }, 0)
  var vencidos    = pagarAberto.filter(function(c) { return c.status === 'vencido' }).length
  _st('fin-total-pagar',  BRL(totalPagar))
  _st('fin-count-pagar',  pagarAberto.length + ' título' + (pagarAberto.length !== 1 ? 's' : '') + ' em aberto' + (vencidos ? ' · ' + vencidos + ' vencido' + (vencidos !== 1 ? 's' : '') : ''))

  var hoje   = new Date(); hoje.setHours(0,0,0,0)
  var hojeStr = hoje.toISOString().slice(0,10)
  var dow    = hoje.getDay()
  var segStr = new Date(hoje.getTime() - (dow === 0 ? 6 : dow - 1) * 86400000).toISOString().slice(0,10)
  var domStr = new Date(hoje.getTime() + (dow === 0 ? 0 : 7 - dow) * 86400000).toISOString().slice(0,10)
  var mesStr = hojeStr.slice(0,7)
  var abertos      = pagarAberto
  var hojeItens    = abertos.filter(function(c) { return c.vencimento === hojeStr })
  var semanaItens  = abertos.filter(function(c) { return c.vencimento >= segStr && c.vencimento <= domStr })
  var mesItens     = abertos.filter(function(c) { return c.vencimento.slice(0,7) === mesStr })
  var sum = function(arr) { return arr.reduce(function(s,c) { return s + c.valor }, 0) }
  var plural = function(n, s) { return n + ' título' + (n !== 1 ? 's' : '') + ' ' + s }
  _st('fin-pagar-hoje',        hojeItens.length   ? BRL(sum(hojeItens))   : 'R$ 0,00')
  _st('fin-pagar-hoje-sub',    plural(hojeItens.length, 'com vencimento hoje'))
  _st('fin-pagar-semana',      semanaItens.length ? BRL(sum(semanaItens)) : 'R$ 0,00')
  _st('fin-pagar-semana-sub',  plural(semanaItens.length, 'vencem esta semana'))
  _st('fin-pagar-mes',         mesItens.length    ? BRL(sum(mesItens))    : 'R$ 0,00')
  _st('fin-pagar-mes-sub',     plural(mesItens.length, 'vencem este mês'))

  var lista = CONTAS_PAGAR.filter(function(c) {
    if (filtSt && c.status !== filtSt) return false
    if (busca && !(c.duplicata.toLowerCase().includes(busca) || c.codForn.toLowerCase().includes(busca) || c.descForn.toLowerCase().includes(busca) || c.despesa.toLowerCase().includes(busca))) return false
    return true
  })
  lista = lista.slice().sort(function(a, b) {
    switch (ordenar) {
      case 'venc-asc':   return a.vencimento.localeCompare(b.vencimento)
      case 'venc-desc':  return b.vencimento.localeCompare(a.vencimento)
      case 'valor-desc': return b.valor - a.valor
      case 'valor-asc':  return a.valor - b.valor
      case 'forn-asc':   return a.descForn.localeCompare(b.descForn, 'pt-BR')
      default:           return a.vencimento.localeCompare(b.vencimento)
    }
  })

  var total      = lista.length
  var totalPages = Math.max(1, Math.ceil(total / _finPagarPerPg))
  if (_finPagarPage > totalPages) _finPagarPage = totalPages
  var inicio = (_finPagarPage - 1) * _finPagarPerPg
  var pagina = lista.slice(inicio, inicio + _finPagarPerPg)

  var STATUS_CFG = {
    a_vencer: { label:'A Vencer', bg:'rgba(245,158,11,.12)', color:'#92400e', border:'rgba(245,158,11,.3)'  },
    vencido:  { label:'Vencido',  bg:'rgba(220,53,69,.10)',  color:'#842029', border:'rgba(220,53,69,.25)'  },
    pago:     { label:'Pago',     bg:'rgba(45,191,126,.12)', color:'#166534', border:'rgba(45,191,126,.3)'  },
  }

  var tbody = document.getElementById('fin-pagar-tbody')
  if (!tbody) return
  if (!pagina.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum registro encontrado.</td></tr>'
  } else {
    var rows = ''
    for (var i = 0; i < pagina.length; i++) {
      var c  = pagina[i]
      var st = STATUS_CFG[c.status] || STATUS_CFG.a_vencer
      var badge = '<span style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:600;background:' + st.bg + ';color:' + st.color + ';border:1px solid ' + st.border + '">' + st.label + '</span>'
      rows +=
        '<tr>' +
          '<td style="font-weight:600;font-family:monospace;font-size:12px">' + c.duplicata + '</td>' +
          '<td><span class="badge badge-navy" style="font-size:11px">' + c.codForn + '</span></td>' +
          '<td style="font-size:13px;font-weight:500;max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c.descForn + '</td>' +
          '<td style="font-size:12px;color:var(--sub);white-space:nowrap">' + c.despesa + '</td>' +
          '<td style="white-space:nowrap;font-size:12px">' + fmtDate(c.emissao) + '</td>' +
          '<td style="white-space:nowrap;font-size:12px;font-weight:600;' + (c.status==='vencido'?'color:#dc3545':'') + '">' + fmtDate(c.vencimento) + '</td>' +
          '<td class="num" style="font-weight:700">' + BRL(c.valor) + '</td>' +
          '<td>' + badge + '</td>' +
        '</tr>'
    }
    tbody.innerHTML = rows
  }

  var totalFiltrado = lista.reduce(function(s,c) { return s + c.valor }, 0)
  _st('fin-pagar-count', (inicio+1) + '–' + Math.min(inicio+_finPagarPerPg,total) + ' de ' + total + ' registro' + (total!==1?'s':''))
  _st('fin-pagar-total', 'Total filtrado: ' + BRL(totalFiltrado))

  var pgEl = document.getElementById('fin-pagar-pagination')
  if (pgEl) pgEl.innerHTML = _finPaginator(_finPagarPage, totalPages, '_finPagarGoPage')
}

// ── Contas a Receber ──
function renderReceber(keepPage) {
  if (!keepPage) _recPage = 1
  var filtTipo = (document.getElementById('rec-filtro-tipo')   || {}).value || ''
  var filtSt   = (document.getElementById('rec-filtro-status') || {}).value || ''
  var ordenar  = (document.getElementById('rec-ordenar')       || {}).value || 'venc-asc'

  function _st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v }

  var tiposCartao   = ['Cartão de Crédito','Cartão de Débito']
  var abertos       = CONTAS_RECEBER.filter(function(c) { return c.status !== 'pago' })
  var totalGeral    = abertos.reduce(function(s,c)  { return s + c.valor }, 0)
  var totalCartao   = abertos.filter(function(c) { return tiposCartao.includes(c.documento) }).reduce(function(s,c) { return s + c.valor }, 0)
  var totalOutros   = abertos.filter(function(c) { return !tiposCartao.includes(c.documento) }).reduce(function(s,c) { return s + c.valor }, 0)
  var cntCartao = abertos.filter(function(c) { return tiposCartao.includes(c.documento) }).length
  var cntOutros = abertos.filter(function(c) { return !tiposCartao.includes(c.documento) }).length
  _st('rec-total-geral',  BRL(totalGeral))
  _st('rec-count-geral',  abertos.length + ' título' + (abertos.length !== 1 ? 's' : '') + ' em aberto')
  _st('rec-total-cartao', BRL(totalCartao))
  _st('rec-count-cartao', cntCartao + ' título' + (cntCartao !== 1 ? 's' : ''))
  _st('rec-total-outros', BRL(totalOutros))
  _st('rec-count-outros', cntOutros + ' título' + (cntOutros !== 1 ? 's' : ''))

  var lista = CONTAS_RECEBER.filter(function(c) {
    if (filtTipo && c.documento !== filtTipo) return false
    if (filtSt   && c.status   !== filtSt)   return false
    return true
  })
  lista = lista.slice().sort(function(a,b) {
    switch (ordenar) {
      case 'venc-asc':   return a.vencimento.localeCompare(b.vencimento)
      case 'venc-desc':  return b.vencimento.localeCompare(a.vencimento)
      case 'valor-desc': return b.valor - a.valor
      case 'valor-asc':  return a.valor - b.valor
      default:           return a.vencimento.localeCompare(b.vencimento)
    }
  })

  var total      = lista.length
  var totalPages = Math.max(1, Math.ceil(total / _recPerPg))
  if (_recPage > totalPages) _recPage = totalPages
  var inicio = (_recPage - 1) * _recPerPg
  var pagina = lista.slice(inicio, inicio + _recPerPg)

  var DOC_ICON = { 'Cartão de Crédito':'💳','Cartão de Débito':'💳','Boleto':'📄','PIX':'⚡','Crediário':'🤝' }

  var tbody = document.getElementById('rec-tbody')
  if (!tbody) return
  if (!pagina.length) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum registro encontrado.</td></tr>'
  } else {
    var rows = ''
    for (var i = 0; i < pagina.length; i++) {
      var c = pagina[i]
      var icon = DOC_ICON[c.documento] || '📋'
      rows +=
        '<tr>' +
          '<td style="font-size:12px;font-weight:600;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis">' + c.empresa + '</td>' +
          '<td style="font-family:monospace;font-size:12px;font-weight:600">' + c.fatura + '</td>' +
          '<td style="text-align:center"><span class="badge badge-navy" style="font-size:11px">' + c.parcela + '</span></td>' +
          '<td style="font-family:monospace;font-size:12px;color:var(--sub)">' + c.codCliente + '</td>' +
          '<td style="font-size:12px;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c.dsCliente + '</td>' +
          '<td style="font-size:12px;white-space:nowrap">' + icon + ' ' + c.documento + '</td>' +
          '<td style="white-space:nowrap;font-size:12px">' + fmtDate(c.emissao) + '</td>' +
          '<td style="white-space:nowrap;font-size:12px;font-weight:600">' + fmtDate(c.vencimento) + '</td>' +
          '<td class="num" style="font-weight:700">' + BRL(c.valor) + '</td>' +
        '</tr>'
    }
    tbody.innerHTML = rows
  }

  var totalFiltrado = lista.reduce(function(s,c) { return s + c.valor }, 0)
  _st('rec-count', (inicio+1) + '–' + Math.min(inicio+_recPerPg,total) + ' de ' + total + ' registro' + (total!==1?'s':''))
  _st('rec-total', 'Total filtrado: ' + BRL(totalFiltrado))

  var pgEl = document.getElementById('rec-pagination')
  if (pgEl) pgEl.innerHTML = _finPaginator(_recPage, Math.max(1, Math.ceil(total/_recPerPg)), '_recGoPage')
}

// ── Saldo Banco ──
function renderSaldo() {
  function _st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v }
  var de  = (document.getElementById('sld-de')  || {}).value || ''
  var ate = (document.getElementById('sld-ate') || {}).value || ''
  var filtrado = SALDOS_BANCO.filter(function(b) {
    if (de  && b.dataRef < de)  return false
    if (ate && b.dataRef > ate) return false
    return true
  })

  if (!filtrado.length) {
    var tbody = document.getElementById('sld-tbody')
    if (tbody) tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--sub)">Nenhum resultado para o período selecionado.</td></tr>'
    _st('sld-total',       BRL(0))
    _st('sld-count',       '0 empresas')
    _st('sld-maior',       '—')
    _st('sld-maior-emp',   '—')
    _st('sld-empresas',    '0')
    _st('sld-bancos',      '—')
    _st('sld-table-count', '0 empresas')
    _st('sld-table-total', 'Total: R$ 0,00')
    return
  }

  var total  = filtrado.reduce(function(s,b) { return s + b.saldo }, 0)
  var maior  = filtrado.reduce(function(m,b) { return b.saldo > m.saldo ? b : m }, filtrado[0])
  var bancos = (function() { var s = {}; filtrado.forEach(function(b) { s[b.banco]=1 }); return Object.keys(s).length })()

  _st('sld-total',    BRL(total))
  _st('sld-count',    filtrado.length + ' empresa' + (filtrado.length!==1?'s':''))
  _st('sld-maior',    BRL(maior.saldo))
  _st('sld-maior-emp',maior.empresa)
  _st('sld-empresas', filtrado.length)
  _st('sld-bancos',   bancos + ' banco' + (bancos!==1?'s':'') + ' distintos')

  var tbody = document.getElementById('sld-tbody')
  if (!tbody) return

  var sorted = filtrado.slice().sort(function(a,b) { return b.saldo - a.saldo })
  var rows = ''
  for (var i = 0; i < sorted.length; i++) {
    var b = sorted[i]
    var p = total > 0 ? (b.saldo / total * 100) : 0
    var barColor = b.saldo === maior.saldo ? 'var(--green)' : 'var(--navy)'
    rows +=
      '<tr>' +
        '<td style="font-size:13px;font-weight:600">' + b.empresa + '</td>' +
        '<td style="font-family:monospace;font-size:12px;color:var(--sub)">' + b.cnpj + '</td>' +
        '<td style="font-size:13px">' + b.banco + '</td>' +
        '<td style="font-size:12px;color:var(--sub)">' + b.agencia + '</td>' +
        '<td style="font-family:monospace;font-size:12px">' + b.conta + '</td>' +
        '<td><span class="badge badge-navy" style="font-size:11px">' + b.tipo + '</span></td>' +
        '<td class="num" style="font-weight:700">' + BRL(b.saldo) + '</td>' +
        '<td style="min-width:120px">' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<div style="flex:1;height:6px;border-radius:99px;background:var(--border);overflow:hidden">' +
              '<div style="width:' + p.toFixed(1) + '%;height:100%;border-radius:99px;background:' + barColor + ';transition:width .4s"></div>' +
            '</div>' +
            '<span style="font-size:11px;font-weight:700;color:var(--sub);min-width:32px;text-align:right">' + Number(p).toFixed(1) + '%</span>' +
          '</div>' +
        '</td>' +
      '</tr>'
  }
  tbody.innerHTML = rows

  _st('sld-table-count', filtrado.length + ' empresa' + (filtrado.length!==1?'s':''))
  _st('sld-table-total', 'Total: ' + BRL(total))
}

// ── Lançamentos Caixa Loja ──
function renderCaixaLoja() {
  function _st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v }
  function _fmtData(d) { if (!d) return '—'; var p = d.split('-'); return p[2] + '/' + p[1] + '/' + p[0] }

  var busca       = ((document.getElementById('cx-busca')          || {}).value || '').toLowerCase()
  var filtLoja    = (document.getElementById('cx-filtro-loja')     || {}).value || ''
  var filtDespesa = (document.getElementById('cx-filtro-despesa')  || {}).value || ''
  var ordenar     = (document.getElementById('cx-ordenar')         || {}).value || 'data-desc'

  var selLoja = document.getElementById('cx-filtro-loja')
  if (selLoja && selLoja.options.length <= 1) {
    var lojas = (function() { var s = {}; LANCTOS_CAIXA_LOJA.forEach(function(l) { s[l.loja]=1 }); return Object.keys(s).sort() })()
    lojas.forEach(function(l) { var o = document.createElement('option'); o.value = l; o.textContent = l; selLoja.appendChild(o) })
  }
  var selDesp = document.getElementById('cx-filtro-despesa')
  if (selDesp && selDesp.options.length <= 1) {
    var despesas = (function() { var s = {}; LANCTOS_CAIXA_LOJA.forEach(function(l) { s[l.expenseName]=1 }); return Object.keys(s).sort() })()
    despesas.forEach(function(d) { var o = document.createElement('option'); o.value = d; o.textContent = d; selDesp.appendChild(o) })
  }

  var lista = LANCTOS_CAIXA_LOJA.filter(function(l) {
    if (filtLoja    && l.loja        !== filtLoja)    return false
    if (filtDespesa && l.expenseName !== filtDespesa) return false
    if (busca && !(l.supplierName.toLowerCase().includes(busca) || l.expenseName.toLowerCase().includes(busca) || String(l.duplicateCode).includes(busca))) return false
    return true
  })
  lista = lista.slice().sort(function(a, b) {
    switch (ordenar) {
      case 'data-desc':  return b.entryDate.localeCompare(a.entryDate)
      case 'data-asc':   return a.entryDate.localeCompare(b.entryDate)
      case 'valor-desc': return b.paidValue - a.paidValue
      case 'valor-asc':  return a.paidValue - b.paidValue
      case 'loja-asc':   return a.loja.localeCompare(b.loja, 'pt-BR')
      default:           return b.entryDate.localeCompare(a.entryDate)
    }
  })

  var totalPago  = lista.reduce(function(s, l) { return s + l.paidValue }, 0)
  var totalJuros = lista.reduce(function(s, l) { return s + l.feesValue }, 0)
  var totalDesc  = lista.reduce(function(s, l) { return s + l.discountValue }, 0)
  var lojasCnt   = (function() { var s = {}; lista.forEach(function(l) { s[l.loja]=1 }); return Object.keys(s).length })()

  _st('cx-total-lanctos', lista.length || '0')
  _st('cx-sub-lanctos',   'Inclusão Via Caixa')
  _st('cx-valor-pago',    BRL(totalPago))
  _st('cx-sub-pago',      lista.length + ' lançamento' + (lista.length !== 1 ? 's' : ''))
  _st('cx-lojas',         lojasCnt || '0')
  _st('cx-fees',          '+' + BRL(totalJuros) + ' / -' + BRL(totalDesc))

  var tbody = document.getElementById('cx-tbody')
  if (!tbody) return
  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="12" style="text-align:center;padding:2rem;color:var(--sub);font-size:13px">Nenhum lançamento encontrado.</td></tr>'
    _st('cx-table-count', '0 lançamentos')
    _st('cx-table-total', '')
    return
  }
  var rows = ''
  for (var i = 0; i < lista.length; i++) {
    var l = lista[i]
    rows +=
      '<tr>' +
        '<td style="font-size:12px;font-weight:600;white-space:nowrap">' + l.branchCode + ' · ' + l.loja + '</td>' +
        '<td style="font-family:monospace;font-size:12px;color:var(--sub)">' + l.duplicateCode + '</td>' +
        '<td style="font-size:12px;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + l.supplierName + '</td>' +
        '<td style="font-size:12px"><span style="background:rgba(99,102,241,.08);color:#6366f1;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:600">' + l.expenseName + '</span></td>' +
        '<td style="font-size:12px;white-space:nowrap">' + _fmtData(l.entryDate) + '</td>' +
        '<td class="num" style="font-size:12px">' + BRL(l.duplicateValue) + '</td>' +
        '<td class="num" style="font-size:12px;color:' + (l.feesValue > 0 ? 'var(--red)' : 'var(--sub)') + '">' + (l.feesValue > 0 ? BRL(l.feesValue) : '—') + '</td>' +
        '<td class="num" style="font-size:12px;color:' + (l.discountValue > 0 ? 'var(--green)' : 'var(--sub)') + '">' + (l.discountValue > 0 ? BRL(l.discountValue) : '—') + '</td>' +
        '<td class="num" style="font-size:13px;font-weight:700">' + BRL(l.paidValue) + '</td>' +
        '<td style="font-size:12px;color:var(--sub);text-align:center">' + l.costCenterCode + '</td>' +
        '<td style="font-size:11px;color:var(--sub);white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis">' + l.userInclusionName + '</td>' +
        '<td><span style="background:rgba(45,191,126,.12);color:#166534;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:600">Liquidado</span></td>' +
      '</tr>'
  }
  tbody.innerHTML = rows

  _st('cx-table-count', lista.length + ' lançamento' + (lista.length !== 1 ? 's' : ''))
  _st('cx-table-total', 'Total pago: ' + BRL(totalPago))
}
