// ── Admin State — Constantes, dados mock e variáveis globais ──
// Dependências: nenhuma (carregado primeiro)

const SESSION_KEY = 'adm_user'
const USR_KEY_MOCK = 'adm_usuarios_mock'
const TIPO_FEATURES_KEY = 'adm_tipo_features'
const SUP_LOJAS_KEY = 'adm_sup_lojas'
const TA_KEY = 'adm_tipos_acesso'

// ── Dados — Lojas ──
const LOJAS = [
  { id:1,   nome:'LFSP PATIO PAULISTA',       cidade:'São Paulo',            uf:'SP', meta:420000, realizado:387600, vendedores:8, atendimentos:1420, pa:3.1, tktMedio:248, vendaFisica:352500, vendaDigital:35100,  ativo:true  },
  { id:2,   nome:'LFSP IG CAMPINAS',          cidade:'Campinas',             uf:'SP', meta:310000, realizado:289200, vendedores:6, atendimentos:1180, pa:2.8, tktMedio:222, vendaFisica:261800, vendaDigital:27400,  ativo:true  },
  { id:3,   nome:'LFSP ELDORADO',             cidade:'São Paulo',            uf:'SP', meta:380000, realizado:401800, vendedores:8, atendimentos:1540, pa:3.3, tktMedio:235, vendaFisica:365200, vendaDigital:36600,  ativo:true  },
  { id:4,   nome:'LFSP MOOCA',                cidade:'São Paulo',            uf:'SP', meta:260000, realizado:238400, vendedores:5, atendimentos:980,  pa:2.7, tktMedio:219, vendaFisica:215800, vendaDigital:22600,  ativo:true  },
  { id:5,   nome:'LFSP PARK SAO CAETANO',     cidade:'São Caetano do Sul',   uf:'SP', meta:295000, realizado:271400, vendedores:6, atendimentos:1120, pa:2.9, tktMedio:218, vendaFisica:245600, vendaDigital:25800,  ativo:true  },
  { id:6,   nome:'LFSP BOURBON',              cidade:'São Paulo',            uf:'SP', meta:340000, realizado:318500, vendedores:7, atendimentos:1290, pa:3.0, tktMedio:222, vendaFisica:289100, vendaDigital:29400,  ativo:true  },
  { id:7,   nome:'LFSP E-COMMERCE',           cidade:'São Paulo',            uf:'SP', meta:180000, realizado:204300, vendedores:3, atendimentos:2840, pa:1.8, tktMedio:72,  vendaFisica:0,      vendaDigital:204300, ativo:true  },
  { id:8,   nome:'LFSP OUTLET GR SAO PAULO',  cidade:'Itaquaquecetuba',      uf:'SP', meta:220000, realizado:198600, vendedores:5, atendimentos:1680, pa:2.2, tktMedio:108, vendaFisica:178700, vendaDigital:19900,  ativo:true  },
  { id:9,   nome:'LFSP OUTLET CATARINA',      cidade:'São Roque',            uf:'SP', meta:195000, realizado:212700, vendedores:4, atendimentos:1510, pa:2.3, tktMedio:128, vendaFisica:191400, vendaDigital:21300,  ativo:true  },
  { id:10,  nome:'LFSP JARDIM SUL',           cidade:'São Paulo',            uf:'SP', meta:280000, realizado:259300, vendedores:6, atendimentos:1050, pa:2.8, tktMedio:222, vendaFisica:234800, vendaDigital:24500,  ativo:true  },
  { id:11,  nome:'LFSP UNIAO DE OSASCO',      cidade:'Osasco',               uf:'SP', meta:240000, realizado:217500, vendedores:5, atendimentos:890,  pa:2.7, tktMedio:221, vendaFisica:196500, vendaDigital:21000,  ativo:true  },
  { id:12,  nome:'LFSP PIRACICABA',           cidade:'Piracicaba',           uf:'SP', meta:210000, realizado:193800, vendedores:4, atendimentos:810,  pa:2.6, tktMedio:216, vendaFisica:175200, vendaDigital:18600,  ativo:true  },
  { id:13,  nome:'LFSP ESPLANADA',            cidade:'Votorantim',           uf:'SP', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:14,  nome:'LFSP GRAND PLAZA',          cidade:'Santo André',          uf:'SP', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:15,  nome:'LFSP ABC',                  cidade:'Santo André',          uf:'SP', meta:250000, realizado:231700, vendedores:5, atendimentos:940,  pa:2.8, tktMedio:222, vendaFisica:209500, vendaDigital:22200,  ativo:true  },
  { id:16,  nome:'LFSP TAMBORE',              cidade:'Barueri',              uf:'SP', meta:320000, realizado:296400, vendedores:7, atendimentos:1230, pa:3.0, tktMedio:218, vendaFisica:268200, vendaDigital:28200,  ativo:true  },
  { id:17,  nome:'LFSP OUTLET ITUPEVA',       cidade:'Itupeva',              uf:'SP', meta:165000, realizado:178600, vendedores:4, atendimentos:1340, pa:2.1, tktMedio:122, vendaFisica:160700, vendaDigital:17900,  ativo:true  },
  { id:18,  nome:'LFSP OUTLET IMIGRANTES',    cidade:'São Bernardo do Campo',uf:'SP', meta:175000, realizado:185400, vendedores:4, atendimentos:1420, pa:2.2, tktMedio:119, vendaFisica:167000, vendaDigital:18400,  ativo:true  },
  { id:100, nome:'AAA CATUAI',                cidade:'Londrina',             uf:'PR', meta:230000, realizado:207800, vendedores:5, atendimentos:880,  pa:2.7, tktMedio:212, vendaFisica:188200, vendaDigital:19600,  ativo:true  },
  { id:101, nome:'CA IBIRAPUERA',             cidade:'São Paulo',            uf:'SP', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:102, nome:'CNS CENTER NORTE',          cidade:'São Paulo',            uf:'SP', meta:290000, realizado:267100, vendedores:6, atendimentos:1100, pa:2.9, tktMedio:220, vendaFisica:241800, vendaDigital:25300,  ativo:true  },
  { id:105, nome:'LGD MUELLER',               cidade:'Curitiba',             uf:'PR', meta:255000, realizado:241800, vendedores:5, atendimentos:980,  pa:2.8, tktMedio:222, vendaFisica:218800, vendaDigital:23000,  ativo:true  },
  { id:106, nome:'MAM PARK BARIGUI',          cidade:'Curitiba',             uf:'PR', meta:275000, realizado:263500, vendedores:6, atendimentos:1060, pa:2.9, tktMedio:223, vendaFisica:238400, vendaDigital:25100,  ativo:true  },
  { id:107, nome:'MC IG PORTO ALEGRE',        cidade:'Porto Alegre',         uf:'RS', meta:245000, realizado:228600, vendedores:5, atendimentos:930,  pa:2.8, tktMedio:221, vendaFisica:206700, vendaDigital:21900,  ativo:true  },
  { id:108, nome:'ML OUTLET BRASILIA',        cidade:'Alexânia',             uf:'GO', meta:185000, realizado:196200, vendedores:4, atendimentos:1480, pa:2.2, tktMedio:122, vendaFisica:177000, vendaDigital:19200,  ativo:true  },
  { id:109, nome:'PMB DOM PEDRO',             cidade:'Campinas',             uf:'SP', meta:270000, realizado:253400, vendedores:6, atendimentos:1040, pa:2.8, tktMedio:218, vendaFisica:229100, vendaDigital:24300,  ativo:true  },
  { id:110, nome:'VIVIRL RECIFE',             cidade:'Recife',               uf:'PE', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:111, nome:'AA PARK JUNDIAI',           cidade:'Jundiaí',              uf:'SP', meta:235000, realizado:219700, vendedores:5, atendimentos:890,  pa:2.7, tktMedio:221, vendaFisica:198600, vendaDigital:21100,  ativo:true  },
  { id:112, nome:'LS OUTLET NOVO HAMBURGO',   cidade:'Novo Hamburgo',        uf:'RS', meta:180000, realizado:191400, vendedores:4, atendimentos:1390, pa:2.2, tktMedio:126, vendaFisica:172600, vendaDigital:18800,  ativo:true  },
  { id:123, nome:'GRF FLAMBOYANT',            cidade:'Goiânia',              uf:'GO', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:125, nome:'DAC FLAMBOYANT',            cidade:'Goiânia',              uf:'GO', meta:0,      realizado:0,      vendedores:0, atendimentos:0,    pa:0,   tktMedio:0,   vendaFisica:0,      vendaDigital:0,      ativo:false },
  { id:126, nome:'CNS IBIRAPUERA',            cidade:'São Paulo',            uf:'SP', meta:360000, realizado:334800, vendedores:7, atendimentos:1350, pa:3.1, tktMedio:224, vendaFisica:303000, vendaDigital:31800,  ativo:true  },
  { id:127, nome:'GRA FLAMBOYANT',            cidade:'Goiânia',              uf:'GO', meta:220000, realizado:198400, vendedores:5, atendimentos:810,  pa:2.7, tktMedio:220, vendaFisica:179600, vendaDigital:18800,  ativo:true  },
]

// ── Dados — Produtos ──
const PRODUTOS = [
  { id:1,  nome:'Tênis Casual Couro Branco',         ref:'TEN-001', marca:'Kildare',     cat:'Tênis',      gen:'M', cor:'Branco',   preco:379.90, precoOutlet:299.90, precoDigital:359.90, custo:152.00, forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[1,2,3,6,15,16],        qtdVendidos:1240, qtdEstoque:312 },
  { id:2,  nome:'Tênis Esportivo Running Pro',       ref:'TEN-002', marca:'West Coast',  cat:'Tênis',      gen:'M', cor:'Preto',    preco:449.90, precoOutlet:349.90, precoDigital:429.90, custo:178.50, forn:'WEST COAST CALÇADOS SA',        ativo:true,  lojas:[1,2,3,4,5,6],          qtdVendidos:987,  qtdEstoque:145 },
  { id:3,  nome:'Sandália Feminina Tiras',           ref:'SAN-001', marca:'Via Marte',   cat:'Sandálias',  gen:'F', cor:'Nude',     preco:219.90, precoOutlet:169.90, precoDigital:209.90, custo:86.00,  forn:'VIA MARTE IND. CALÇADOS',       ativo:true,  lojas:[2,3,5,8,9],            qtdVendidos:854,  qtdEstoque:203 },
  { id:4,  nome:'Bota Cano Médio Masculina',         ref:'BOT-001', marca:'Kildare',     cat:'Botas',      gen:'M', cor:'Marrom',   preco:589.90, precoOutlet:459.90, precoDigital:0,       custo:234.00, forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[1,3,6,16],             qtdVendidos:731,  qtdEstoque:89  },
  { id:5,  nome:'Tênis Slip-On Tecido',              ref:'TEN-003', marca:'Moleca',      cat:'Tênis',      gen:'F', cor:'Azul',     preco:289.90, precoOutlet:219.90, precoDigital:279.90, custo:112.00, forn:'MOLECA CALÇADOS LTDA',          ativo:true,  lojas:[2,4,5,9,15],           qtdVendidos:698,  qtdEstoque:274 },
  { id:6,  nome:'Sapatênis Couro Marrom',            ref:'SAP-001', marca:'Kildare',     cat:'Sapatênis',  gen:'M', cor:'Marrom',   preco:339.90, precoOutlet:269.90, precoDigital:329.90, custo:138.00, forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[1,4,6,8],              qtdVendidos:615,  qtdEstoque:167 },
  { id:7,  nome:'Sandália Feminina Plataforma',      ref:'SAN-002', marca:'Beira Rio',   cat:'Sandálias',  gen:'F', cor:'Preto',    preco:249.90, precoOutlet:189.90, precoDigital:239.90, custo:98.50,  forn:'BEIRA RIO IND. CALÇADOS SA',    ativo:true,  lojas:[1,2,3,8,9],            qtdVendidos:572,  qtdEstoque:58  },
  { id:8,  nome:'Tênis Infantil com Velcro',         ref:'TEN-004', marca:'Pampili',     cat:'Tênis',      gen:'I', cor:'Rosa',     preco:199.90, precoOutlet:149.90, precoDigital:189.90, custo:78.00,  forn:'PAMPILI CALÇADOS LTDA',         ativo:true,  lojas:[2,4,5,15,16],          qtdVendidos:543,  qtdEstoque:421 },
  { id:9,  nome:'Chinelo Masculino Anatômico',       ref:'CHI-001', marca:'Comfortflex', cat:'Chinelos',   gen:'M', cor:'Preto',    preco:129.90, precoOutlet:99.90,  precoDigital:119.90, custo:48.00,  forn:'COMFORTFLEX IND. LTDA',         ativo:true,  lojas:[1,3,6,8],              qtdVendidos:498,  qtdEstoque:334 },
  { id:10, nome:'Meia Cano Médio Kit 3 Pares',       ref:'MEI-001', marca:'West Coast',  cat:'Acessórios', gen:'U', cor:'Sortido',  preco:49.90,  precoOutlet:39.90,  precoDigital:44.90,  custo:18.50,  forn:'WEST COAST CALÇADOS SA',        ativo:true,  lojas:[1,2,3,4,5,6,8,9,15,16], qtdVendidos:1890, qtdEstoque:760 },
  { id:11, nome:'Cinto Masculino Couro Legítimo',    ref:'CIN-001', marca:'Kildare',     cat:'Acessórios', gen:'M', cor:'Preto',    preco:159.90, precoOutlet:0,       precoDigital:149.90, custo:62.00,  forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[1,2,4,6,16],           qtdVendidos:476,  qtdEstoque:193 },
  { id:12, nome:'Bolsa Feminina Couro Sintético',    ref:'BOL-001', marca:'Via Marte',   cat:'Acessórios', gen:'F', cor:'Caramelo', preco:299.90, precoOutlet:229.90, precoDigital:289.90, custo:118.00, forn:'VIA MARTE IND. CALÇADOS',       ativo:true,  lojas:[1,3,5,8,9],            qtdVendidos:389,  qtdEstoque:72  },
  { id:13, nome:'Tênis Feminino Chunky',             ref:'TEN-005', marca:'Moleca',      cat:'Tênis',      gen:'F', cor:'Branco',   preco:319.90, precoOutlet:249.90, precoDigital:309.90, custo:124.00, forn:'MOLECA CALÇADOS LTDA',          ativo:true,  lojas:[2,3,6,15,16],          qtdVendidos:312,  qtdEstoque:156 },
  { id:14, nome:'Bota Feminina Over the Knee',       ref:'BOT-002', marca:'Via Marte',   cat:'Botas',      gen:'F', cor:'Preto',    preco:649.90, precoOutlet:499.90, precoDigital:629.90, custo:258.00, forn:'VIA MARTE IND. CALÇADOS',       ativo:true,  lojas:[1,2,6],                qtdVendidos:287,  qtdEstoque:43  },
  { id:15, nome:'Sandália Masculina Tira Dupla',     ref:'SAN-003', marca:'Kildare',     cat:'Sandálias',  gen:'M', cor:'Marrom',   preco:189.90, precoOutlet:149.90, precoDigital:179.90, custo:74.00,  forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[3,4,5,8,9],            qtdVendidos:254,  qtdEstoque:89  },
  { id:16, nome:'Tênis Casual Feminino Canvas',      ref:'TEN-006', marca:'Moleca',      cat:'Tênis',      gen:'F', cor:'Amarelo',  preco:259.90, precoOutlet:199.90, precoDigital:249.90, custo:101.00, forn:'MOLECA CALÇADOS LTDA',          ativo:false, lojas:[1,2,3,4,5],            qtdVendidos:423,  qtdEstoque:198 },
  { id:17, nome:'Palmilha Ortopédica Gel',           ref:'PAL-001', marca:'Comfortflex', cat:'Acessórios', gen:'U', cor:'Bege',     preco:59.90,  precoOutlet:44.90,  precoDigital:54.90,  custo:22.00,  forn:'COMFORTFLEX IND. LTDA',         ativo:true,  lojas:[1,2,3,4,5,6,8,9,15,16], qtdVendidos:876,  qtdEstoque:534 },
  { id:18, nome:'Sapatilha Feminina Ballet',         ref:'SAP-002', marca:'Beira Rio',   cat:'Sapatênis',  gen:'F', cor:'Nude',     preco:189.90, precoOutlet:0,       precoDigital:179.90, custo:74.50,  forn:'BEIRA RIO IND. CALÇADOS SA',    ativo:true,  lojas:[2,4,5,8,15],           qtdVendidos:318,  qtdEstoque:167 },
  { id:19, nome:'Tênis Infantil Pisca LED',          ref:'TEN-007', marca:'Pampili',     cat:'Tênis',      gen:'I', cor:'Azul',     preco:229.90, precoOutlet:179.90, precoDigital:219.90, custo:89.50,  forn:'PAMPILI CALÇADOS LTDA',         ativo:true,  lojas:[1,2,3,5,16],           qtdVendidos:234,  qtdEstoque:312 },
  { id:20, nome:'Chinelo Feminino Slide',            ref:'CHI-002', marca:'Moleca',      cat:'Chinelos',   gen:'F', cor:'Rosa',     preco:99.90,  precoOutlet:79.90,  precoDigital:94.90,  custo:38.00,  forn:'MOLECA CALÇADOS LTDA',          ativo:true,  lojas:[3,4,6,8,9],            qtdVendidos:567,  qtdEstoque:289 },
  { id:21, nome:'Mochila Esportiva Nylon',           ref:'MOC-001', marca:'West Coast',  cat:'Acessórios', gen:'U', cor:'Preto',    preco:189.90, precoOutlet:149.90, precoDigital:179.90, custo:0,      forn:'WEST COAST CALÇADOS SA',        ativo:true,  lojas:[1,4,6,16],             qtdVendidos:198,  qtdEstoque:84  },
  { id:22, nome:'Tênis Masculino Couro Premium',     ref:'TEN-008', marca:'Kildare',     cat:'Tênis',      gen:'M', cor:'Preto',    preco:0,       precoOutlet:0,       precoDigital:0,       custo:238.00, forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[1,6,15],               qtdVendidos:143,  qtdEstoque:62  },
  { id:23, nome:'Sandália Infantil Borracha',        ref:'SAN-004', marca:'Pampili',     cat:'Sandálias',  gen:'I', cor:'Verde',    preco:129.90, precoOutlet:99.90,  precoDigital:0,       custo:49.50,  forn:'PAMPILI CALÇADOS LTDA',         ativo:false, lojas:[2,4,9],                qtdVendidos:89,   qtdEstoque:34  },
  { id:24, nome:'Bota Masculina Trabalho',           ref:'BOT-003', marca:'Kildare',     cat:'Botas',      gen:'M', cor:'Marrom',   preco:489.90, precoOutlet:379.90, precoDigital:469.90, custo:0,      forn:'KILDARE BRASIL LTDA',          ativo:true,  lojas:[3,5,8,9,15],           qtdVendidos:167,  qtdEstoque:55  },
]

// ── Dados — Vendedores ──
const VENDEDORES = [
  { id:1,  nome:'Lázaro de Macêdo',  cargo:'Vendedor',             lojaId:1, meta:20000, realizado:18430, ativo:true  },
  { id:2,  nome:'Ivan Grapea',       cargo:'Vendedor',             lojaId:1, meta:20000, realizado:0,     ativo:false },
  { id:3,  nome:'Gerson Passos',     cargo:'Vendedor Responsável', lojaId:1, meta:25000, realizado:22810, ativo:true  },
  { id:4,  nome:'Flavio Ribeiro',    cargo:'Vendedor',             lojaId:1, meta:18000, realizado:15340, ativo:true  },
  { id:5,  nome:'Carla Menezes',     cargo:'Vendedor Responsável', lojaId:2, meta:30000, realizado:31200, ativo:true  },
  { id:6,  nome:'Patrícia Lemos',    cargo:'Vendedor',             lojaId:2, meta:22000, realizado:24100, ativo:true  },
  { id:7,  nome:'Rodrigo Faria',     cargo:'Vendedor',             lojaId:2, meta:22000, realizado:19850, ativo:true  },
  { id:8,  nome:'Thiago Neves',      cargo:'Vendedor',             lojaId:2, meta:22000, realizado:21430, ativo:true  },
  { id:9,  nome:'Juliana Borges',    cargo:'Vendedor',             lojaId:2, meta:20000, realizado:17920, ativo:true  },
  { id:10, nome:'Felipe Duarte',     cargo:'Vendedor',             lojaId:2, meta:20000, realizado:18300, ativo:true  },
  { id:11, nome:'Marcelo Correa',    cargo:'Vendedor Responsável', lojaId:3, meta:28000, realizado:23410, ativo:true  },
  { id:12, nome:'Renata Vieira',     cargo:'Vendedor',             lojaId:3, meta:18000, realizado:14720, ativo:true  },
  { id:13, nome:'Paulo Machado',     cargo:'Vendedor',             lojaId:3, meta:18000, realizado:12140, ativo:true  },
  { id:14, nome:'Andressa Lima',     cargo:'Vendedor Responsável', lojaId:4, meta:25000, realizado:28340, ativo:true  },
  { id:15, nome:'Carlos Souza',      cargo:'Vendedor',             lojaId:4, meta:20000, realizado:22180, ativo:true  },
  { id:16, nome:'Natália Costa',     cargo:'Vendedor',             lojaId:4, meta:18000, realizado:19640, ativo:true  },
  { id:17, nome:'Diego Alves',       cargo:'Vendedor',             lojaId:4, meta:18000, realizado:16940, ativo:true  },
  { id:18, nome:'Simone Ferreira',   cargo:'Vendedor Responsável', lojaId:5, meta:22000, realizado:19870, ativo:false },
  { id:19, nome:'Bruno Martins',     cargo:'Vendedor',             lojaId:5, meta:16000, realizado:14230, ativo:false },
  { id:20, nome:'Letícia Ramos',     cargo:'Vendedor',             lojaId:5, meta:16000, realizado:11240, ativo:false },
]

// ── Dados — Financeiro ──
const CONTAS_PAGAR = [
  { id:1,  duplicata:'NF-004521', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-02', vencimento:'2026-06-02', valor:12480.00,  status:'vencido'  },
  { id:2,  duplicata:'NF-004522', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-02', vencimento:'2026-07-02', valor:12480.00,  status:'a_vencer' },
  { id:3,  duplicata:'NF-004523', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-02', vencimento:'2026-08-02', valor:12480.00,  status:'a_vencer' },
  { id:4,  duplicata:'NF-007831', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-10', vencimento:'2026-06-10', valor:8950.00,   status:'a_vencer' },
  { id:5,  duplicata:'NF-007832', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-10', vencimento:'2026-07-10', valor:8950.00,   status:'a_vencer' },
  { id:6,  duplicata:'NF-002310', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO',emissao:'2026-04-28', vencimento:'2026-05-28', valor:1840.50,   status:'vencido'  },
  { id:7,  duplicata:'NF-002311', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO',emissao:'2026-05-20', vencimento:'2026-06-20', valor:1840.50,   status:'a_vencer' },
  { id:8,  duplicata:'NF-009145', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-15', vencimento:'2026-06-15', valor:14200.00,  status:'a_vencer' },
  { id:9,  duplicata:'NF-009146', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-15', vencimento:'2026-07-15', valor:14200.00,  status:'a_vencer' },
  { id:10, duplicata:'NF-009147', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-15', vencimento:'2026-08-15', valor:14200.00,  status:'a_vencer' },
  { id:11, duplicata:'NF-001188', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',             emissao:'2026-04-30', vencimento:'2026-05-15', valor:980.00,    status:'pago'     },
  { id:12, duplicata:'NF-001189', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',             emissao:'2026-05-31', vencimento:'2026-06-15', valor:1120.00,   status:'a_vencer' },
  { id:13, duplicata:'NF-007833', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-04-10', vencimento:'2026-05-10', valor:7650.00,   status:'vencido'  },
  { id:14, duplicata:'NF-004520', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-04-02', vencimento:'2026-05-02', valor:11900.00,  status:'pago'     },
  { id:15, duplicata:'NF-009144', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-04-15', vencimento:'2026-05-15', valor:13500.00,  status:'pago'     },
  { id:16, duplicata:'NF-002312', codForn:'311',  descForn:'E C AR CONDICIONADO LTDA',                             despesa:'MANUTENCAO DE AR CONDICIONADO',emissao:'2026-06-01', vencimento:'2026-07-01', valor:1840.50,   status:'a_vencer' },
  { id:17, duplicata:'NF-001190', codForn:'838',  descForn:'EMPRESA BRASILEIRA DE CORREIOS E TELEGRAFOS',          despesa:'FRETE E CARRETOS',             emissao:'2026-06-10', vencimento:'2026-06-25', valor:980.00,    status:'a_vencer' },
  { id:18, duplicata:'NF-004524', codForn:'1500', descForn:'RADAMES ARTEFATOS DE COURO LTDA',                      despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-02', vencimento:'2026-09-02', valor:12480.00,  status:'a_vencer' },
  { id:19, duplicata:'NF-007834', codForn:'295',  descForn:'PITUKA IND. COMERCIO E BENEFICIAMENTO DE FIOS LTDA',   despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-10', vencimento:'2026-08-10', valor:8950.00,   status:'a_vencer' },
  { id:20, duplicata:'NF-009148', codForn:'657',  descForn:'CIRCUNFERENCIA ARTEFATOS DE COURO LTDA',               despesa:'MERCADORIAS PARA REVENDA',     emissao:'2026-05-15', vencimento:'2026-09-15', valor:14200.00,  status:'a_vencer' },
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
  { id:1, empresa:'LFSP PATIO PAULISTA',   cnpj:'12.345.678/0001-01', banco:'Bradesco',  agencia:'1234-5', conta:'00012345-6', saldo:48320.00,  tipo:'CC' },
  { id:2, empresa:'LFSP IG CAMPINAS',      cnpj:'12.345.678/0002-92', banco:'Itaú',      agencia:'0892-1', conta:'00098712-3', saldo:22150.50,  tipo:'CC' },
  { id:3, empresa:'LFSP ELDORADO',         cnpj:'12.345.678/0003-73', banco:'Santander', agencia:'3310-0', conta:'00043210-9', saldo:15480.00,  tipo:'CC' },
  { id:4, empresa:'LFSP MOOCA',            cnpj:'12.345.678/0004-54', banco:'Bradesco',  agencia:'1234-5', conta:'00056781-2', saldo:31240.75,  tipo:'CC' },
  { id:5, empresa:'LFSP PARK SAO CAETANO', cnpj:'12.345.678/0005-35', banco:'Caixa',     agencia:'0047-3', conta:'00011223-4', saldo:9870.00,   tipo:'CC' },
  { id:6, empresa:'LFSP BOURBON',          cnpj:'12.345.678/0006-16', banco:'Itaú',      agencia:'0892-1', conta:'00112334-5', saldo:18650.20,  tipo:'CC' },
  { id:7, empresa:'LFSP E-COMMERCE',       cnpj:'12.345.678/0007-07', banco:'Bradesco',  agencia:'1234-5', conta:'00098123-7', saldo:54320.00,  tipo:'CC' },
]

// ── Dados — Lançamentos Caixa Loja ──
const LANCTOS_CAIXA_LOJA = [
  { id:1,  branchCode:1,  loja:'PATIO PAULISTA',       duplicateCode:21774, supplierCode:536408, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',       supplierCpfCnpj:'12.356.100/0015-30', installmentCode:1, bearerCode:1020, entryDate:'2026-04-06', issueDate:'2026-04-06', dueDate:'2026-04-06', settlementDate:'2026-04-06', status:'N', duplicateValue:74.95,  feesValue:0,    discountValue:0,  paidValue:74.95,  expenseCode:2405016, expenseName:'DESPESAS DE LOJA',         costCenterCode:1, proratedPercentage:100, proratedValue:74.95,  inclusionType:3, userInclusionName:'GERENTE PATIO PAULISTA' },
  { id:2,  branchCode:1,  loja:'PATIO PAULISTA',       duplicateCode:21775, supplierCode:721003, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',    supplierCpfCnpj:'45.291.756/0001-00', installmentCode:1, bearerCode:1020, entryDate:'2026-04-08', issueDate:'2026-04-08', dueDate:'2026-04-08', settlementDate:'2026-04-08', status:'N', duplicateValue:132.40, feesValue:0,    discountValue:0,  paidValue:132.40, expenseCode:2405017, expenseName:'MATERIAL DE ESCRITÓRIO',    costCenterCode:1, proratedPercentage:100, proratedValue:132.40, inclusionType:3, userInclusionName:'GERENTE PATIO PAULISTA' },
  { id:3,  branchCode:1,  loja:'PATIO PAULISTA',       duplicateCode:21801, supplierCode:310045, supplierName:'ECT EMPRESA CORREIOS E TELEGRAFOS',          supplierCpfCnpj:'34.028.316/0040-11', installmentCode:1, bearerCode:1020, entryDate:'2026-04-15', issueDate:'2026-04-15', dueDate:'2026-04-15', settlementDate:'2026-04-15', status:'N', duplicateValue:28.50,  feesValue:0,    discountValue:0,  paidValue:28.50,  expenseCode:2405021, expenseName:'FRETES E CORREIOS',         costCenterCode:1, proratedPercentage:100, proratedValue:28.50,  inclusionType:3, userInclusionName:'GERENTE PATIO PAULISTA' },
  { id:4,  branchCode:2,  loja:'IG CAMPINAS',          duplicateCode:19230, supplierCode:480112, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            supplierCpfCnpj:'08.741.230/0001-89', installmentCode:1, bearerCode:1021, entryDate:'2026-04-05', issueDate:'2026-04-05', dueDate:'2026-04-05', settlementDate:'2026-04-05', status:'N', duplicateValue:118.00, feesValue:0,    discountValue:5.00, paidValue:113.00, expenseCode:2405020, expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:2, proratedPercentage:100, proratedValue:113.00, inclusionType:3, userInclusionName:'GERENTE IG CAMPINAS' },
  { id:5,  branchCode:2,  loja:'IG CAMPINAS',          duplicateCode:19248, supplierCode:536408, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',         supplierCpfCnpj:'12.356.100/0015-30', installmentCode:1, bearerCode:1021, entryDate:'2026-04-12', issueDate:'2026-04-12', dueDate:'2026-04-12', settlementDate:'2026-04-12', status:'N', duplicateValue:62.80,  feesValue:0,    discountValue:0,  paidValue:62.80,  expenseCode:2405016, expenseName:'DESPESAS DE LOJA',         costCenterCode:2, proratedPercentage:100, proratedValue:62.80,  inclusionType:3, userInclusionName:'GERENTE IG CAMPINAS' },
  { id:6,  branchCode:3,  loja:'ELDORADO',             duplicateCode:33541, supplierCode:655800, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',        supplierCpfCnpj:'22.918.047/0001-73', installmentCode:1, bearerCode:1022, entryDate:'2026-04-03', issueDate:'2026-04-03', dueDate:'2026-04-03', settlementDate:'2026-04-03', status:'N', duplicateValue:215.60, feesValue:0,    discountValue:0,  paidValue:215.60, expenseCode:2405018, expenseName:'EMBALAGENS E SACOLAS',      costCenterCode:3, proratedPercentage:100, proratedValue:215.60, inclusionType:3, userInclusionName:'GERENTE ELDORADO' },
  { id:7,  branchCode:3,  loja:'ELDORADO',             duplicateCode:33562, supplierCode:721003, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',    supplierCpfCnpj:'45.291.756/0001-00', installmentCode:1, bearerCode:1022, entryDate:'2026-04-10', issueDate:'2026-04-10', dueDate:'2026-04-10', settlementDate:'2026-04-10', status:'N', duplicateValue:89.90,  feesValue:0,    discountValue:0,  paidValue:89.90,  expenseCode:2405017, expenseName:'MATERIAL DE ESCRITÓRIO',    costCenterCode:3, proratedPercentage:100, proratedValue:89.90,  inclusionType:3, userInclusionName:'GERENTE ELDORADO' },
  { id:8,  branchCode:3,  loja:'ELDORADO',             duplicateCode:33580, supplierCode:190234, supplierName:'TECNIC MANUTENCAO E SERVICOS ME',            supplierCpfCnpj:'31.445.672/0001-15', installmentCode:1, bearerCode:1022, entryDate:'2026-04-18', issueDate:'2026-04-18', dueDate:'2026-04-18', settlementDate:'2026-04-18', status:'N', duplicateValue:340.00, feesValue:0,    discountValue:0,  paidValue:340.00, expenseCode:2405022, expenseName:'MANUTENÇÃO DE EQUIPAMENTOS', costCenterCode:3, proratedPercentage:100, proratedValue:340.00, inclusionType:3, userInclusionName:'GERENTE ELDORADO' },
  { id:9,  branchCode:4,  loja:'MOOCA',                duplicateCode:17610, supplierCode:480112, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            supplierCpfCnpj:'08.741.230/0001-89', installmentCode:1, bearerCode:1023, entryDate:'2026-04-07', issueDate:'2026-04-07', dueDate:'2026-04-07', settlementDate:'2026-04-07', status:'N', duplicateValue:95.50,  feesValue:0,    discountValue:0,  paidValue:95.50,  expenseCode:2405020, expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:4, proratedPercentage:100, proratedValue:95.50,  inclusionType:3, userInclusionName:'GERENTE MOOCA' },
  { id:10, branchCode:4,  loja:'MOOCA',                duplicateCode:17625, supplierCode:310045, supplierName:'ECT EMPRESA CORREIOS E TELEGRAFOS',          supplierCpfCnpj:'34.028.316/0040-11', installmentCode:1, bearerCode:1023, entryDate:'2026-04-14', issueDate:'2026-04-14', dueDate:'2026-04-14', settlementDate:'2026-04-14', status:'N', duplicateValue:19.80,  feesValue:1.20, discountValue:0,  paidValue:21.00,  expenseCode:2405021, expenseName:'FRETES E CORREIOS',         costCenterCode:4, proratedPercentage:100, proratedValue:21.00,  inclusionType:3, userInclusionName:'GERENTE MOOCA' },
  { id:11, branchCode:5,  loja:'PARK SAO CAETANO',     duplicateCode:24880, supplierCode:536408, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',         supplierCpfCnpj:'12.356.100/0015-30', installmentCode:1, bearerCode:1024, entryDate:'2026-04-06', issueDate:'2026-04-06', dueDate:'2026-04-06', settlementDate:'2026-04-06', status:'N', duplicateValue:68.00,  feesValue:0,    discountValue:0,  paidValue:68.00,  expenseCode:2405016, expenseName:'DESPESAS DE LOJA',         costCenterCode:5, proratedPercentage:100, proratedValue:68.00,  inclusionType:3, userInclusionName:'GERENTE PARK SAO CAETANO' },
  { id:12, branchCode:5,  loja:'PARK SAO CAETANO',     duplicateCode:24901, supplierCode:855620, supplierName:'LIQUIGAS DISTRIBUIDORA SA',                  supplierCpfCnpj:'17.162.082/0001-22', installmentCode:1, bearerCode:1024, entryDate:'2026-04-20', issueDate:'2026-04-20', dueDate:'2026-04-20', settlementDate:'2026-04-20', status:'N', duplicateValue:54.30,  feesValue:0,    discountValue:0,  paidValue:54.30,  expenseCode:2405023, expenseName:'GÀS E COMBUSTÍVEIS',        costCenterCode:5, proratedPercentage:100, proratedValue:54.30,  inclusionType:3, userInclusionName:'GERENTE PARK SAO CAETANO' },
  { id:13, branchCode:6,  loja:'BOURBON',              duplicateCode:28310, supplierCode:655800, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',        supplierCpfCnpj:'22.918.047/0001-73', installmentCode:1, bearerCode:1025, entryDate:'2026-04-09', issueDate:'2026-04-09', dueDate:'2026-04-09', settlementDate:'2026-04-09', status:'N', duplicateValue:188.40, feesValue:0,    discountValue:8.40, paidValue:180.00, expenseCode:2405018, expenseName:'EMBALAGENS E SACOLAS',      costCenterCode:6, proratedPercentage:100, proratedValue:180.00, inclusionType:3, userInclusionName:'GERENTE BOURBON' },
  { id:14, branchCode:6,  loja:'BOURBON',              duplicateCode:28335, supplierCode:190234, supplierName:'TECNIC MANUTENCAO E SERVICOS ME',            supplierCpfCnpj:'31.445.672/0001-15', installmentCode:1, bearerCode:1025, entryDate:'2026-04-16', issueDate:'2026-04-16', dueDate:'2026-04-16', settlementDate:'2026-04-16', status:'N', duplicateValue:280.00, feesValue:0,    discountValue:0,  paidValue:280.00, expenseCode:2405022, expenseName:'MANUTENÇÃO DE EQUIPAMENTOS', costCenterCode:6, proratedPercentage:100, proratedValue:280.00, inclusionType:3, userInclusionName:'GERENTE BOURBON' },
  { id:15, branchCode:8,  loja:'OUTLET GR SAO PAULO',  duplicateCode:10512, supplierCode:720100, supplierName:'PARK ESTACIONAMENTOS LTDA',                  supplierCpfCnpj:'07.354.982/0001-44', installmentCode:1, bearerCode:1027, entryDate:'2026-04-11', issueDate:'2026-04-11', dueDate:'2026-04-11', settlementDate:'2026-04-11', status:'N', duplicateValue:45.00,  feesValue:0,    discountValue:0,  paidValue:45.00,  expenseCode:2405024, expenseName:'ESTACIONAMENTO E TRANSPORTE', costCenterCode:8, proratedPercentage:100, proratedValue:45.00,  inclusionType:3, userInclusionName:'GERENTE OUTLET GR SAO PAULO' },
  { id:16, branchCode:8,  loja:'OUTLET GR SAO PAULO',  duplicateCode:10528, supplierCode:721003, supplierName:'KALUNGA COMERCIO E IND. PAPELARIA LTDA',    supplierCpfCnpj:'45.291.756/0001-00', installmentCode:1, bearerCode:1027, entryDate:'2026-04-22', issueDate:'2026-04-22', dueDate:'2026-04-22', settlementDate:'2026-04-22', status:'N', duplicateValue:76.80,  feesValue:0,    discountValue:0,  paidValue:76.80,  expenseCode:2405017, expenseName:'MATERIAL DE ESCRITÓRIO',    costCenterCode:8, proratedPercentage:100, proratedValue:76.80,  inclusionType:3, userInclusionName:'GERENTE OUTLET GR SAO PAULO' },
  { id:17, branchCode:9,  loja:'OUTLET CATARINA',      duplicateCode:11240, supplierCode:480112, supplierName:'PADARIA EMPORIO DO PALADAR LTDA',            supplierCpfCnpj:'08.741.230/0001-89', installmentCode:1, bearerCode:1028, entryDate:'2026-04-04', issueDate:'2026-04-04', dueDate:'2026-04-04', settlementDate:'2026-04-04', status:'N', duplicateValue:82.00,  feesValue:0,    discountValue:0,  paidValue:82.00,  expenseCode:2405020, expenseName:'ALIMENTAÇÃO E COFFEE BREAK', costCenterCode:9, proratedPercentage:100, proratedValue:82.00,  inclusionType:3, userInclusionName:'GERENTE OUTLET CATARINA' },
  { id:18, branchCode:9,  loja:'OUTLET CATARINA',      duplicateCode:11258, supplierCode:855620, supplierName:'LIQUIGAS DISTRIBUIDORA SA',                  supplierCpfCnpj:'17.162.082/0001-22', installmentCode:1, bearerCode:1028, entryDate:'2026-04-17', issueDate:'2026-04-17', dueDate:'2026-04-17', settlementDate:'2026-04-17', status:'N', duplicateValue:48.70,  feesValue:0,    discountValue:0,  paidValue:48.70,  expenseCode:2405023, expenseName:'GÁS E COMBUSTÍVEIS',        costCenterCode:9, proratedPercentage:100, proratedValue:48.70,  inclusionType:3, userInclusionName:'GERENTE OUTLET CATARINA' },
  { id:19, branchCode:10, loja:'JARDIM SUL',            duplicateCode:15890, supplierCode:536408, supplierName:'CLEAN BRASIL SERV. DE LIMPEZA LTDA',         supplierCpfCnpj:'12.356.100/0015-30', installmentCode:1, bearerCode:1029, entryDate:'2026-04-06', issueDate:'2026-04-06', dueDate:'2026-04-06', settlementDate:'2026-04-06', status:'N', duplicateValue:71.00,  feesValue:0,    discountValue:0,  paidValue:71.00,  expenseCode:2405016, expenseName:'DESPESAS DE LOJA',         costCenterCode:10,proratedPercentage:100, proratedValue:71.00,  inclusionType:3, userInclusionName:'GERENTE JARDIM SUL' },
  { id:20, branchCode:10, loja:'JARDIM SUL',            duplicateCode:15904, supplierCode:655800, supplierName:'PAPEMAX EMBALAGENS E PLASTICOS LTDA',        supplierCpfCnpj:'22.918.047/0001-73', installmentCode:1, bearerCode:1029, entryDate:'2026-04-23', issueDate:'2026-04-23', dueDate:'2026-04-23', settlementDate:'2026-04-23', status:'N', duplicateValue:164.20, feesValue:0,    discountValue:4.20, paidValue:160.00, expenseCode:2405018, expenseName:'EMBALAGENS E SACOLAS',      costCenterCode:10,proratedPercentage:100, proratedValue:160.00, inclusionType:3, userInclusionName:'GERENTE JARDIM SUL' },
]

// ── Usuários seed ──
const USR_SEED = [
  { id:1,  nome:'Lázaro de Macêdo',          email:'lazaro@cnsonline.com.br',               tipo:'super_admin', cargo:'Super Admin', nivel:5, ativo:true,  lojaId:null, lojasIds:[] },
  { id:2,  nome:'Afonso Tarsitano',           email:'afonso@cnsonline.com.br',               tipo:'super_admin', cargo:'Super Admin', nivel:5, ativo:true,  lojaId:null, lojasIds:[] },
  // PDV
  { id:3,  nome:'LFSP PATIO PAULISTA',        email:'cnspatiopaulista@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:1,   lojasIds:[1],   senha:'1234' },
  { id:4,  nome:'LFSP IG CAMPINAS',           email:'cnsigcampinas@cnsonline.com.br',     tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:2,   lojasIds:[2],   senha:'1234' },
  { id:5,  nome:'LFSP ELDORADO',              email:'cnseldorado@cnsonline.com.br',       tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:3,   lojasIds:[3],   senha:'1234' },
  { id:6,  nome:'LFSP MOOCA',                 email:'cnsmooca@cnsonline.com.br',          tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:4,   lojasIds:[4],   senha:'1234' },
  { id:7,  nome:'LFSP PARK SAO CAETANO',      email:'cnsparksaocaetano@cnsonline.com.br', tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:5,   lojasIds:[5],   senha:'1234' },
  { id:8,  nome:'LFSP BOURBON',               email:'cnsbourbon@cnsonline.com.br',        tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:6,   lojasIds:[6],   senha:'1234' },
  { id:9,  nome:'LFSP E-COMMERCE',            email:'cnsecommerce@cnsonline.com.br',      tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:7,   lojasIds:[7],   senha:'1234' },
  { id:10, nome:'LFSP OUTLET GR SAO PAULO',   email:'cnsoutletgrandesp@cnsonline.com.br', tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:8,   lojasIds:[8],   senha:'1234' },
  { id:11, nome:'LFSP OUTLET CATARINA',       email:'cnsoutletcatarina@cnsonline.com.br', tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:9,   lojasIds:[9],   senha:'1234' },
  { id:12, nome:'LFSP JARDIM SUL',            email:'cnsjardimsul@cnsonline.com.br',      tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:10,  lojasIds:[10],  senha:'1234' },
  { id:13, nome:'LFSP UNIAO DE OSASCO',       email:'cnsuniaodeosasco@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:11,  lojasIds:[11],  senha:'1234' },
  { id:14, nome:'LFSP PIRACICABA',            email:'cnspiracicaba@cnsonline.com.br',     tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:12,  lojasIds:[12],  senha:'1234' },
  { id:15, nome:'LFSP ESPLANADA',             email:'cnsesplanada@cnsonline.com.br',      tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:13,  lojasIds:[13],  senha:'1234' },
  { id:16, nome:'LFSP GRAND PLAZA',           email:'cnsgrandplaza@cnsonline.com.br',     tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:14,  lojasIds:[14],  senha:'1234' },
  { id:17, nome:'LFSP ABC',                   email:'cnsabc@cnsonline.com.br',            tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:15,  lojasIds:[15],  senha:'1234' },
  { id:18, nome:'LFSP TAMBORE',               email:'cnstambore@cnsonline.com.br',        tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:16,  lojasIds:[16],  senha:'1234' },
  { id:19, nome:'LFSP OUTLET ITUPEVA',        email:'cnsoutletitupeva@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:17,  lojasIds:[17],  senha:'1234' },
  { id:20, nome:'LFSP OUTLET IMIGRANTES',     email:'cnsoutletimigrantes@cnsonline.com.br',tipo:'pdv',cargo:'PDV', nivel:1, ativo:true,  lojaId:18,  lojasIds:[18],  senha:'1234' },
  { id:21, nome:'AAA CATUAI',                 email:'cnscatuai@cnsonline.com.br',         tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:100, lojasIds:[100], senha:'1234' },
  { id:22, nome:'CA IBIRAPUERA',              email:'cnsibirapuera101@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:101, lojasIds:[101], senha:'1234' },
  { id:23, nome:'CNS CENTER NORTE',           email:'cnscenternorte@cnsonline.com.br',    tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:102, lojasIds:[102], senha:'1234' },
  { id:24, nome:'LGD MUELLER',                email:'cnsmueller@cnsonline.com.br',        tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:105, lojasIds:[105], senha:'1234' },
  { id:25, nome:'MAM PARK BARIGUI',           email:'cnsparkbarigui@cnsonline.com.br',    tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:106, lojasIds:[106], senha:'1234' },
  { id:26, nome:'MC IG PORTO ALEGRE',         email:'cnsigportoalegre@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:107, lojasIds:[107], senha:'1234' },
  { id:27, nome:'ML OUTLET BRASILIA',         email:'cnsoutletbrasilia@cnsonline.com.br', tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:108, lojasIds:[108], senha:'1234' },
  { id:28, nome:'PMB DOM PEDRO',              email:'cnsdompedro@cnsonline.com.br',       tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:109, lojasIds:[109], senha:'1234' },
  { id:29, nome:'VIVIRL RECIFE',              email:'cnsrecife@cnsonline.com.br',         tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:110, lojasIds:[110], senha:'1234' },
  { id:30, nome:'AA PARK JUNDIAI',            email:'cnsparkjundiai@cnsonline.com.br',    tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:111, lojasIds:[111], senha:'1234' },
  { id:31, nome:'LS OUTLET NOVO HAMBURGO',    email:'cnsoutletplatinum@cnsonline.com.br', tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:112, lojasIds:[112], senha:'1234' },
  { id:32, nome:'GRF FLAMBOYANT',             email:'cnsflamboyant123@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:123, lojasIds:[123], senha:'1234' },
  { id:33, nome:'DAC FLAMBOYANT',             email:'cnsflamboyant125@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:false, lojaId:125, lojasIds:[125], senha:'1234' },
  { id:34, nome:'CNS IBIRAPUERA',             email:'cnsibirapuera126@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:126, lojasIds:[126], senha:'1234' },
  { id:35, nome:'GRA FLAMBOYANT',             email:'cnsflamboyant127@cnsonline.com.br',  tipo:'pdv', cargo:'PDV', nivel:1, ativo:true,  lojaId:127, lojasIds:[127], senha:'1234' },
]

// ── Paginação de dashboard ──
const DASH_PG_SIZE = 8
let _dashRankPage = 1, _dashBarrasPage = 1, _dashVrankPage = 1, _dashPrankPage = 1, _dashAlerPage = 1, _dashVencPage = 1

// ── Paginação financeiro ──
let _finPagarPage    = 1
const _finPagarPerPg = 15
let _recPage    = 1
const _recPerPg = 15

// ── Paginação usuários ──
let _usrSearch = '', _usrFilterTipo = '', _usrFilterStatus = '', _usrFilterTA = '', _usrPage = 1
const _usrPerPage = 15

// ── Helpers ──
const BRL = n => 'R$ ' + Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
const R   = (n,d=1) => Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d})
const pct = (r,m) => m > 0 ? (r/m)*100 : 0
function progColor(p) { return p>=100?'#2dbf7e':p>=80?'#1a3068':p>=60?'#f59e0b':'#dc3545' }
function progBadge(p) { return p>=100?'badge-green':p>=80?'badge-navy':p>=60?'badge-amber':'badge-red' }
function nivelBadge(n){ return n>=5?'badge-navy':n>=4?'badge-purple':n>=3?'badge-amber':'badge-gray' }
function fmtDate(s) { if (!s) return '—'; try { return new Date(s+'T00:00:00').toLocaleDateString('pt-BR') } catch { return s } }

// ── Dados agrupamentos de tipos ──
const TIPOS_GESTAO_TOTAL  = new Set(['super_admin','supervisao_geral'])
const TIPOS_GESTAO        = new Set(['super_admin','supervisao_geral','financeiro','administrativo'])
const TIPOS_CONFIGURACAO  = new Set(['super_admin','supervisao_geral','administrativo'])
const TIPOS_REGRAS_ACESSO = new Set(['super_admin','supervisao_geral','administrativo'])
const TIPOS_FINANCEIRO    = new Set(['super_admin','supervisao_geral','financeiro'])
const TIPOS_OPERACIONAL   = new Set(['super_admin','supervisao_geral','supervisao_regional','compras'])
const TIPOS_DEPT          = new Set(['financeiro','compras','rh_pessoal','administrativo'])

function isGestao(tipo)      { return TIPOS_GESTAO.has(tipo || currentUser?.tipo) }
function isGestaoTotal(tipo) { return TIPOS_GESTAO_TOTAL.has(tipo || currentUser?.tipo) }
