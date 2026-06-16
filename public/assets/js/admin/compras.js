// ══ Compras — Pedidos de Compra ════════════════════════════════
// Fonte: base_pedcompraCMPFC001.csv
// Tipo de produto inferido pelo nome do fornecedor (produto)

const _COMPRAS_KEY  = 'cns_pedidos_compra_v3'   // v3 força reset do localStorage
const _CPR_PER_PAGE = 15
let   _cprPage      = 1

// ── Dados CSV (semicolon-separated) ──────────────────────────
// Colunas: empresa;pedido;codForn;dsForn;situacao;
//          solicitada;atendida;pendente;dtInclusao;dtPrevEntrega;dtLimEnt;atraso;dtBaixa

const _CPR_CSV = `1;510;1500;RADAMES ARTEFATOS DE COURO LTDA;1;25;0;25;08/12/2025;;25/02/2026;0;19/12/2025
1;511;1500;RADAMES ARTEFATOS DE COURO LTDA;1;10;0;10;08/12/2025;;15/02/2026;0;
1;250872;1781;WEILL IND. E COM. LTDA;1;226;0;226;01/12/2025;;25/12/2025;0;
1;250919;750;DANTON CONFECCOES E MODAS LTDA;3;27;20;7;30/10/2025;;20/12/2025;2;16/12/2025
1;251629;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;90;89;1;30/10/2025;;21/12/2025;1;19/12/2025
1;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
1;980103;1015;I. X. MACHADO LTDA;1;76;0;76;27/10/2025;;25/01/2026;0;
1;2599001;1500;RADAMES ARTEFATOS DE COURO LTDA;1;18;0;18;28/11/2025;;20/01/2026;0;
1;25999001;1500;RADAMES ARTEFATOS DE COURO LTDA;1;22;0;22;28/11/2025;;20/01/2026;0;17/12/2025
2;418;1500;RADAMES ARTEFATOS DE COURO LTDA;1;26;0;26;06/10/2025;;15/12/2025;7;
2;475;1015;I. X. MACHADO LTDA;1;28;0;28;29/11/2025;;05/01/2026;0;
2;477;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;60;0;60;08/12/2025;;05/01/2026;0;
2;479;1500;RADAMES ARTEFATOS DE COURO LTDA;1;7;0;7;08/12/2025;;15/02/2026;0;
2;250929;750;DANTON CONFECCOES E MODAS LTDA;3;21;20;1;29/10/2025;;10/12/2025;12;19/12/2025
2;251468;1015;I. X. MACHADO LTDA;1;274;0;274;29/10/2025;;15/12/2025;7;
2;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
2;2599002;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;28/11/2025;;20/01/2026;0;
2;25999002;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;28/11/2025;;20/01/2026;0;
3;494;1500;RADAMES ARTEFATOS DE COURO LTDA;1;17;0;17;08/12/2025;;15/02/2026;0;
3;250927;750;DANTON CONFECCOES E MODAS LTDA;3;47;44;3;29/10/2025;;10/12/2025;12;16/12/2025
3;251613;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;109;77;32;30/10/2025;;30/12/2025;0;15/12/2025
3;251660;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;36;0;36;03/11/2025;;20/12/2025;2;
3;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;20/01/2026;0;
3;2599003;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
4;451;1015;I. X. MACHADO LTDA;1;32;0;32;29/11/2025;;05/01/2026;0;
4;452;1500;RADAMES ARTEFATOS DE COURO LTDA;1;31;0;31;08/12/2025;;20/02/2026;0;
4;454;1500;RADAMES ARTEFATOS DE COURO LTDA;1;9;0;9;08/12/2025;;25/02/2026;0;
4;455;1500;RADAMES ARTEFATOS DE COURO LTDA;1;10;0;10;08/12/2025;;15/02/2026;0;
4;251470;1015;I. X. MACHADO LTDA;1;347;0;347;29/10/2025;;15/12/2025;7;
4;251618;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;144;127;17;30/10/2025;;30/11/2025;22;14/11/2025
4;2599004;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;28/11/2025;;20/01/2026;0;
5;439;1500;RADAMES ARTEFATOS DE COURO LTDA;1;35;0;35;08/12/2025;;20/02/2026;0;
5;441;1500;RADAMES ARTEFATOS DE COURO LTDA;1;19;0;19;08/12/2025;;25/02/2026;0;
5;442;1500;RADAMES ARTEFATOS DE COURO LTDA;1;6;0;6;08/12/2025;;15/02/2026;0;
5;250921;750;DANTON CONFECCOES E MODAS LTDA;3;25;23;2;30/10/2025;;10/12/2025;12;15/12/2025
6;403;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;6;0;6;10/11/2025;;10/12/2025;12;
6;404;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;8;0;8;10/11/2025;;10/12/2025;12;
6;430;1500;RADAMES ARTEFATOS DE COURO LTDA;1;9;0;9;08/12/2025;;25/02/2026;0;
6;431;1500;RADAMES ARTEFATOS DE COURO LTDA;1;2;0;2;08/12/2025;;15/02/2026;0;
6;250945;750;DANTON CONFECCOES E MODAS LTDA;1;13;0;13;29/10/2025;;10/12/2025;12;
6;251609;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;48;34;14;30/10/2025;;30/12/2025;0;18/12/2025
6;251658;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;27;0;27;03/11/2025;;20/12/2025;2;
6;2599006;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;28/11/2025;;20/01/2026;0;
7;465;1500;RADAMES ARTEFATOS DE COURO LTDA;1;45;0;45;08/12/2025;;25/02/2026;0;
7;466;1500;RADAMES ARTEFATOS DE COURO LTDA;1;25;0;25;08/12/2025;;15/02/2026;0;
7;250922;750;DANTON CONFECCOES E MODAS LTDA;3;63;57;6;29/10/2025;;10/12/2025;12;19/12/2025
7;251611;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;95;40;55;30/10/2025;;30/12/2025;0;17/12/2025
7;251680;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;30;0;30;03/11/2025;;20/12/2025;2;
7;2599007;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;17/12/2025;;10/01/2026;0;
8;250934;750;DANTON CONFECCOES E MODAS LTDA;3;16;15;1;30/10/2025;;10/12/2025;12;19/11/2025
8;251623;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;40;25;15;30/10/2025;;30/12/2025;0;15/12/2025
8;252238;295;PITUKA INDUSTRIA COMERCIO E BENEFICIAMENTO DE FIOS LTDA;1;79;0;79;11/12/2025;;05/01/2026;0;
8;25999008;1500;RADAMES ARTEFATOS DE COURO LTDA;1;8;0;8;28/11/2025;;20/01/2026;0;
9;355;1500;RADAMES ARTEFATOS DE COURO LTDA;3;24;17;7;30/10/2025;;10/12/2025;12;17/11/2025
9;387;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;69;0;69;08/12/2025;;05/01/2026;0;
9;388;1500;RADAMES ARTEFATOS DE COURO LTDA;1;8;0;8;08/12/2025;;25/02/2026;0;
9;389;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;08/12/2025;;15/02/2026;0;
9;251664;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;30;0;30;03/11/2025;;20/12/2025;2;
9;2599009;1500;RADAMES ARTEFATOS DE COURO LTDA;1;9;0;9;28/11/2025;;20/01/2026;0;
10;539;636;CDI PLASTIC INDUSTRIA COMERCIO IMPORTACAO E EXPORTACAO EIREL;1;40;0;40;25/11/2025;;20/12/2025;2;
10;558;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;08/12/2025;;15/02/2026;0;
10;250230;1500;RADAMES ARTEFATOS DE COURO LTDA;1;22;0;22;07/11/2025;;15/12/2025;7;
10;2599010;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
10;25999010;1500;RADAMES ARTEFATOS DE COURO LTDA;3;6;3;3;28/11/2025;;20/01/2026;0;16/12/2025
11;380;295;PITUKA INDUSTRIA COMERCIO E BENEFICIAMENTO DE FIOS LTDA;1;65;0;65;10/11/2025;;15/12/2025;7;
11;410;1500;RADAMES ARTEFATOS DE COURO LTDA;1;8;0;8;08/12/2025;;15/02/2026;0;
11;250924;750;DANTON CONFECCOES E MODAS LTDA;3;21;17;4;25/11/2025;;10/12/2025;12;16/12/2025
11;251634;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;90;88;2;31/10/2025;;25/11/2025;27;19/11/2025
11;2599011;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;28/11/2025;;20/01/2026;0;
11;25999011;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;28/11/2025;;20/01/2026;0;
12;367;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;08/12/2025;;25/02/2026;0;
12;368;1500;RADAMES ARTEFATOS DE COURO LTDA;1;10;0;10;08/12/2025;;15/02/2026;0;
12;250926;750;DANTON CONFECCOES E MODAS LTDA;3;20;18;2;30/10/2025;;20/12/2025;2;03/12/2025
12;251670;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;30;28;2;03/11/2025;;20/12/2025;2;18/12/2025
12;251978;923;FORT SPUMA IND.E COM. DE PALMILHAS LTDA.;1;60;0;60;19/11/2025;;15/12/2025;7;
12;25999012;1500;RADAMES ARTEFATOS DE COURO LTDA;1;8;0;8;28/11/2025;;20/01/2026;0;
13;92;1724;TURUNELLI INDUSTRIA DE CALCADOS LTDA ME;3;33;32;1;06/11/2023;;20/11/2023;763;13/11/2023
13;116;1724;TURUNELLI INDUSTRIA DE CALCADOS LTDA ME;3;27;26;1;09/02/2024;;28/02/2024;663;17/02/2024
13;126;500763;MAXLOG IMPORTACAO E EXPORTACAO LTDA;1;4;0;4;26/02/2024;;01/04/2024;630;
13;164;1695;TJ IND. E COM. DE CALCADOS LTDA;1;34;0;34;06/05/2024;;30/05/2024;571;
13;166;1695;TJ IND. E COM. DE CALCADOS LTDA;1;50;0;50;06/05/2024;;30/05/2024;571;
13;170;1695;TJ IND. E COM. DE CALCADOS LTDA;1;69;0;69;14/05/2024;;30/05/2024;571;
13;176;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;3;24;23;1;24/05/2024;;31/05/2024;570;05/06/2024
13;178;505682;FERRICELLI INDUSTRIA COMERCIO DE CALCADOS LTDA;3;27;24;3;27/05/2024;;31/05/2024;570;05/06/2024
13;179;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;3;61;60;1;29/05/2024;;15/06/2024;555;05/06/2024
13;182;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;15;14;1;04/06/2024;;10/06/2024;560;20/06/2024
13;184;1724;TURUNELLI INDUSTRIA DE CALCADOS LTDA ME;1;4;0;4;06/06/2024;;15/06/2024;555;
13;206;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;13/08/2024;;30/09/2024;448;
13;240864;750;DANTON CONFECCOES E MODAS LTDA;3;30;27;3;16/07/2024;;30/07/2024;510;12/08/2024
14;230876;750;DANTON CONFECCOES E MODAS LTDA;1;2;0;2;22/08/2023;;10/09/2023;834;
15;353;1500;RADAMES ARTEFATOS DE COURO LTDA;1;19;0;19;04/08/2025;;30/11/2025;22;24/09/2025
15;413;1500;RADAMES ARTEFATOS DE COURO LTDA;3;35;33;2;10/11/2025;;15/12/2025;7;03/12/2025
15;434;609;CALCADOS WIND FOUR EIRELI;1;25;0;25;29/11/2025;;20/12/2025;2;12/12/2025
15;443;1500;RADAMES ARTEFATOS DE COURO LTDA;1;25;0;25;08/12/2025;;20/02/2026;0;
15;445;1500;RADAMES ARTEFATOS DE COURO LTDA;1;9;0;9;08/12/2025;;25/02/2026;0;
15;446;1500;RADAMES ARTEFATOS DE COURO LTDA;1;6;0;6;08/12/2025;;15/02/2026;0;
15;250928;750;DANTON CONFECCOES E MODAS LTDA;3;23;22;1;29/10/2025;;10/12/2025;12;17/12/2025
15;251657;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;30;29;1;03/11/2025;;20/12/2025;2;17/12/2025
15;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
15;2299015;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;28/11/2025;;20/01/2026;0;
16;446;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;87;0;87;08/12/2025;;05/01/2026;0;
16;447;1500;RADAMES ARTEFATOS DE COURO LTDA;1;26;0;26;08/12/2025;;25/02/2026;0;
16;448;1500;RADAMES ARTEFATOS DE COURO LTDA;1;10;0;10;08/12/2025;;15/02/2026;0;
16;250924;750;DANTON CONFECCOES E MODAS LTDA;1;21;0;21;30/10/2025;;20/12/2025;2;
16;251633;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;96;73;23;31/10/2025;;30/12/2025;0;16/12/2025
16;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
16;2599016;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;28/11/2025;;20/01/2026;0;
16;25999016;1500;RADAMES ARTEFATOS DE COURO LTDA;1;7;0;7;28/11/2025;;20/01/2026;0;
17;325;750;DANTON CONFECCOES E MODAS LTDA;3;3;2;1;06/10/2025;;04/11/2025;48;28/11/2025
17;375;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;98;0;98;08/12/2025;;05/01/2026;0;
17;376;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;08/12/2025;;25/02/2026;0;
17;377;1500;RADAMES ARTEFATOS DE COURO LTDA;1;10;0;10;08/12/2025;;15/02/2026;0;
17;250871;1781;WEILL IND. E COM. LTDA;1;12;0;12;16/12/2025;;30/12/2025;0;
17;250932;750;DANTON CONFECCOES E MODAS LTDA;3;31;29;2;30/10/2025;;10/12/2025;12;16/12/2025
17;990090;609;CALCADOS WIND FOUR EIRELI;1;111;0;111;27/11/2025;;30/12/2025;0;
18;189;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;2;0;2;25/11/2025;;20/12/2025;2;
18;201;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;36;0;36;08/12/2025;;05/01/2026;0;
18;990042;1500;RADAMES ARTEFATOS DE COURO LTDA;1;42;0;42;30/04/2024;;30/11/2025;22;
18;2599018;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;28/11/2025;;20/01/2026;0;
100;437;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;16;0;16;10/11/2025;;10/12/2025;12;
100;458;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;19;0;19;29/11/2025;;15/12/2025;7;
100;465;1500;RADAMES ARTEFATOS DE COURO LTDA;1;17;0;17;08/12/2025;;20/02/2026;0;
100;466;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;36;0;36;08/12/2025;;05/01/2026;0;
100;467;1500;RADAMES ARTEFATOS DE COURO LTDA;1;11;0;11;08/12/2025;;25/02/2026;0;
100;468;1500;RADAMES ARTEFATOS DE COURO LTDA;1;7;0;7;08/12/2025;;15/02/2026;0;
100;251655;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;25;24;1;03/11/2025;;10/12/2025;12;17/12/2025
100;990105;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;18;0;18;17/12/2025;;05/01/2026;0;
100;2599100;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
102;478;505694;SICALTH IND E COM DE CALCADOS LTDA;1;52;0;52;06/10/2025;;07/11/2025;45;16/10/2025
102;539;1500;RADAMES ARTEFATOS DE COURO LTDA;1;39;0;39;08/12/2025;;20/02/2026;0;
102;540;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;88;0;88;08/12/2025;;05/01/2026;0;
102;541;1500;RADAMES ARTEFATOS DE COURO LTDA;1;14;0;14;08/12/2025;;25/02/2026;0;
102;542;1500;RADAMES ARTEFATOS DE COURO LTDA;1;13;0;13;08/12/2025;;15/02/2026;0;
102;251679;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;27;25;2;03/11/2025;;20/12/2025;2;18/12/2025
102;980099;750;DANTON CONFECCOES E MODAS LTDA;1;3;0;3;27/10/2025;;25/01/2026;0;
102;980102;1015;I. X. MACHADO LTDA;1;29;0;29;27/10/2025;;25/01/2026;0;
102;2599102;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
105;415;1500;RADAMES ARTEFATOS DE COURO LTDA;1;30;0;30;08/12/2025;;20/02/2026;0;
105;416;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;40;0;40;08/12/2025;;05/01/2026;0;
105;417;1500;RADAMES ARTEFATOS DE COURO LTDA;1;29;0;29;08/12/2025;;25/02/2026;0;
105;418;1500;RADAMES ARTEFATOS DE COURO LTDA;1;14;0;14;08/12/2025;;15/02/2026;0;
105;990105;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;10;0;10;17/12/2025;;05/01/2026;0;
105;2599105;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
106;468;609;CALCADOS WIND FOUR EIRELI;1;32;0;32;29/11/2025;;20/12/2025;2;16/12/2025
106;477;1500;RADAMES ARTEFATOS DE COURO LTDA;1;30;0;30;08/12/2025;;20/02/2026;0;
106;478;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;71;0;71;08/12/2025;;05/01/2026;0;
106;479;1500;RADAMES ARTEFATOS DE COURO LTDA;1;28;0;28;08/12/2025;;25/02/2026;0;
106;480;1500;RADAMES ARTEFATOS DE COURO LTDA;1;21;0;21;08/12/2025;;15/02/2026;0;
106;250231;1500;RADAMES ARTEFATOS DE COURO LTDA;1;2;0;2;02/12/2025;;25/12/2025;0;
106;250923;750;DANTON CONFECCOES E MODAS LTDA;3;24;11;13;30/10/2025;;20/12/2025;2;26/11/2025
106;250924;750;DANTON CONFECCOES E MODAS LTDA;1;1;0;1;15/12/2025;;31/12/2025;0;
106;251457;1015;I. X. MACHADO LTDA;3;152;142;10;29/10/2025;;25/11/2025;27;13/11/2025
106;251641;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;68;65;3;31/10/2025;;30/12/2025;0;16/12/2025
106;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
107;468;1500;RADAMES ARTEFATOS DE COURO LTDA;1;22;0;22;08/12/2025;;20/02/2026;0;
107;470;1500;RADAMES ARTEFATOS DE COURO LTDA;1;68;0;68;08/12/2025;;25/02/2026;0;
107;471;1500;RADAMES ARTEFATOS DE COURO LTDA;1;26;0;26;08/12/2025;;15/02/2026;0;
107;250925;750;DANTON CONFECCOES E MODAS LTDA;3;32;18;14;30/10/2025;;20/12/2025;2;09/12/2025
107;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
107;990105;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;28;0;28;17/12/2025;;05/01/2026;0;
107;2599107;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;17/12/2025;;10/01/2026;0;
107;25999107;1500;RADAMES ARTEFATOS DE COURO LTDA;3;2;1;1;28/11/2025;;20/01/2026;0;19/12/2025
108;292;1500;RADAMES ARTEFATOS DE COURO LTDA;3;9;7;2;10/11/2025;;15/12/2025;7;10/12/2025
108;318;1086;ISMY IND. E COM. DE CONFECCOES LTDA;1;220;0;220;29/11/2025;;20/12/2025;2;
108;323;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;37;0;37;08/12/2025;;05/01/2026;0;
108;250782;1781;WEILL IND. E COM. LTDA;1;140;0;140;05/11/2025;;30/11/2025;22;
108;251645;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;37;18;19;31/10/2025;;30/12/2025;0;16/12/2025
108;251677;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;22;0;22;03/11/2025;;20/12/2025;2;
108;2599108;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;28/11/2025;;20/01/2026;0;
108;25999108;1500;RADAMES ARTEFATOS DE COURO LTDA;3;6;3;3;28/11/2025;;20/01/2026;0;19/12/2025
109;435;1500;RADAMES ARTEFATOS DE COURO LTDA;1;22;0;22;08/12/2025;;20/02/2026;0;
109;436;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;40;0;40;08/12/2025;;05/01/2026;0;
109;437;1500;RADAMES ARTEFATOS DE COURO LTDA;1;19;0;19;08/12/2025;;25/02/2026;0;
109;438;1500;RADAMES ARTEFATOS DE COURO LTDA;1;12;0;12;08/12/2025;;15/02/2026;0;
109;251500;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;82;36;46;25/09/2025;;10/10/2025;73;29/09/2025
109;980104;1015;I. X. MACHADO LTDA;1;55;0;55;27/10/2025;;25/01/2026;0;
109;2599109;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;28/11/2025;;20/01/2026;0;
110;316;505688;CORONELLO INDUSTRIA E COM E CALC LTDA;1;21;0;21;10/11/2025;;30/11/2025;22;
110;337;1500;RADAMES ARTEFATOS DE COURO LTDA;1;21;0;21;08/12/2025;;20/02/2026;0;
110;338;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;117;0;117;08/12/2025;;05/01/2026;0;
110;339;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;08/12/2025;;25/02/2026;0;
110;340;1500;RADAMES ARTEFATOS DE COURO LTDA;1;5;0;5;08/12/2025;;15/02/2026;0;
110;250170;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;05/11/2025;;30/11/2025;22;
111;336;505694;SICALTH IND E COM DE CALCADOS LTDA;1;76;0;76;06/10/2025;;15/12/2025;7;
111;355;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;21;0;21;10/11/2025;;30/11/2025;22;03/12/2025
111;361;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;14;0;14;18/11/2025;;10/12/2025;12;03/12/2025
111;362;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;4;0;4;18/11/2025;;05/12/2025;17;03/12/2025
111;376;1015;I. X. MACHADO LTDA;3;20;10;10;29/11/2025;;05/01/2026;0;19/12/2025
111;377;1500;RADAMES ARTEFATOS DE COURO LTDA;1;23;0;23;08/12/2025;;20/02/2026;0;
111;379;1500;RADAMES ARTEFATOS DE COURO LTDA;1;7;0;7;08/12/2025;;25/02/2026;0;
111;380;1500;RADAMES ARTEFATOS DE COURO LTDA;1;7;0;7;08/12/2025;;15/02/2026;0;
111;251601;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;53;51;2;30/10/2025;;30/12/2025;0;17/12/2025
111;251654;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;30;29;1;31/10/2025;;15/12/2025;7;17/12/2025
111;2599111;1500;RADAMES ARTEFATOS DE COURO LTDA;1;4;0;4;27/11/2025;;20/01/2026;0;
112;289;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;58;0;58;08/12/2025;;05/01/2026;0;
112;290;1500;RADAMES ARTEFATOS DE COURO LTDA;1;1;0;1;08/12/2025;;25/02/2026;0;
112;291;1500;RADAMES ARTEFATOS DE COURO LTDA;1;9;0;9;08/12/2025;;15/02/2026;0;
112;250930;750;DANTON CONFECCOES E MODAS LTDA;3;28;13;15;30/10/2025;;20/12/2025;2;28/11/2025
112;251639;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;48;31;17;31/10/2025;;30/12/2025;0;15/12/2025
112;251674;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;1;20;0;20;03/11/2025;;20/12/2025;2;
112;2599112;1500;RADAMES ARTEFATOS DE COURO LTDA;1;11;0;11;28/11/2025;;20/01/2026;0;
112;25999112;1500;RADAMES ARTEFATOS DE COURO LTDA;1;3;0;3;28/11/2025;;20/01/2026;0;
126;213;609;CALCADOS WIND FOUR EIRELI;1;25;0;25;29/11/2025;;20/12/2025;2;
126;220;1015;I. X. MACHADO LTDA;1;29;0;29;29/11/2025;;05/01/2026;0;
126;221;1500;RADAMES ARTEFATOS DE COURO LTDA;1;21;0;21;08/12/2025;;20/02/2026;0;
126;223;1500;RADAMES ARTEFATOS DE COURO LTDA;1;11;0;11;08/12/2025;;25/02/2026;0;
126;224;1500;RADAMES ARTEFATOS DE COURO LTDA;1;6;0;6;08/12/2025;;15/02/2026;0;
126;251472;1015;I. X. MACHADO LTDA;1;236;0;236;31/10/2025;;20/12/2025;2;
126;251653;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;63;46;17;31/10/2025;;30/12/2025;0;19/12/2025
126;2599126;1500;RADAMES ARTEFATOS DE COURO LTDA;1;6;0;6;28/11/2025;;20/01/2026;0;
127;153;1500;RADAMES ARTEFATOS DE COURO LTDA;1;12;0;12;30/10/2025;;10/12/2025;12;
127;161;295;PITUKA INDUSTRIA COMERCIO E BENEFICIAMENTO DE FIOS LTDA;3;100;95;5;10/11/2025;;15/12/2025;7;09/12/2025
127;162;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;27;0;27;10/11/2025;;10/12/2025;12;
127;183;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;20;0;20;29/11/2025;;15/12/2025;7;
127;184;1426;PEREIRA E DOMENICE INDUSTRIA DE CALCADOS LTDA;1;22;0;22;29/11/2025;;10/12/2025;12;
127;188;505694;SICALTH IND E COM DE CALCADOS LTDA;1;65;0;65;29/11/2025;;25/12/2025;0;
127;189;505694;SICALTH IND E COM DE CALCADOS LTDA;1;7;0;7;29/11/2025;;25/12/2025;0;
127;190;505694;SICALTH IND E COM DE CALCADOS LTDA;1;13;0;13;29/11/2025;;25/12/2025;0;
127;192;1500;RADAMES ARTEFATOS DE COURO LTDA;1;29;0;29;08/12/2025;;20/02/2026;0;
127;193;732148;A. G. M. INDUSTRIA DE CALCADOS LTDA;1;38;0;38;08/12/2025;;05/01/2026;0;
127;194;1500;RADAMES ARTEFATOS DE COURO LTDA;1;69;0;69;08/12/2025;;25/02/2026;0;
127;195;1500;RADAMES ARTEFATOS DE COURO LTDA;1;19;0;19;08/12/2025;;15/02/2026;0;
127;250931;750;DANTON CONFECCOES E MODAS LTDA;3;71;65;6;29/10/2025;;10/12/2025;12;18/12/2025
127;251605;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;89;87;2;30/10/2025;;30/12/2025;0;18/12/2025
127;251656;451538;ANTONNELA COMERCIO DE ARTEFATOS EM COURO LTDA;3;36;35;1;03/11/2025;;20/12/2025;2;18/12/2025
127;252100;726337;MGM COMERCIO DE ACESSORIOS DE MODA LTDA;1;30;0;30;11/12/2025;;10/01/2026;0;
127;2599127;1500;RADAMES ARTEFATOS DE COURO LTDA;1;6;0;6;28/11/2025;;20/01/2026;0;`

// ── Parser CSV → objetos ──────────────────────────────────────

function _parseCsv() {
  return _CPR_CSV.trim().split('\n').map((line, i) => {
    const f = line.split(';')
    return {
      id:            `${f[0]}-${f[1]}`,
      empresa:       f[0],
      pedido:        f[1],
      codForn:       f[2],
      dsForn:        f[3],
      situacao:      parseInt(f[4]) || 1,
      solicitada:    parseInt(f[5]) || 0,
      atendida:      parseInt(f[6]) || 0,
      pendente:      parseInt(f[7]) || 0,
      dtInclusao:    f[8]  || '',
      dtPrevEntrega: f[9]  || '',
      dtLimEnt:      f[10] || '',
      atraso:        parseInt(f[11]) || 0,
      dtBaixa:       f[12] || '',
    }
  })
}

// ── Status: derivado da Situação + quantidades ────────────────

function _inferStatus(p) {
  if (p.situacao === 3 && p.pendente > 0)  return 'parcial'
  if (p.situacao === 3 && p.pendente === 0) return 'atendido'
  return 'em_andamento'
}

// ── Tipo de produto: mapeado pelo nome do fornecedor/produto ──

function _inferTipo(dsForn) {
  const f = (dsForn || '').toUpperCase()
  if (/CALC|CALÇADO|WIND FOUR|CORONELLO|SICALTH|FERRICELLI|TJ IND|TURUNELLI/.test(f)) return 'Calçados'
  if (/COURO|ARTEFATO|ACESSORIO|RADAMES|ANTONNELA|MGM|I\. X\. MACHADO|PITUKA|MAXLOG/.test(f)) return 'Acessórios'
  if (/CONFEC|WEILL|ISMY|DANTON/.test(f)) return 'Confecção'
  return 'Outros'
}

// ── Status visual ─────────────────────────────────────────────

const _CPR_STATUS = {
  em_andamento: { label: 'Em Andamento',         cls: 'badge-indigo', cor: 'var(--indigo)'      },
  parcial:      { label: 'Parcialmente Recebido', cls: 'badge-amber',  cor: 'var(--amber)'       },
  atendido:     { label: 'Atendido',              cls: 'badge-green',  cor: 'var(--green)'       },
  cancelado:    { label: 'Cancelado',             cls: 'badge-coral',  cor: 'var(--coral)'       },
}

const _CPR_TIPO_COR = {
  'Calçados':   { cor: '#3730a3', bg: 'rgba(99,91,255,.09)',   cls: 'badge-indigo' },
  'Acessórios': { cor: '#78350f', bg: 'rgba(245,158,11,.10)',  cls: 'badge-amber'  },
  'Confecção':  { cor: '#145434', bg: 'rgba(45,191,126,.08)',  cls: 'badge-green'  },
  'Outros':     { cor: 'var(--sub)', bg: 'var(--neutral-100)', cls: 'badge-gray'   },
}

// ── Persistência ──────────────────────────────────────────────

function _comprasLoad() {
  try {
    const d = JSON.parse(localStorage.getItem(_COMPRAS_KEY))
    if (Array.isArray(d) && d.length && d[0].empresa !== undefined) return d
  } catch {}
  const seed = _parseCsv()
  localStorage.setItem(_COMPRAS_KEY, JSON.stringify(seed))
  return seed
}

// ── Render principal ──────────────────────────────────────────

function renderCompras() {
  const todos   = _comprasLoad()
  const busca   = (document.getElementById('cpr-busca')?.value || '').toLowerCase()
  const fStatus = document.getElementById('cpr-filtro-status')?.value || ''
  const fTipo   = document.getElementById('cpr-filtro-tipo')?.value   || ''

  const filtrados = todos.filter(p => {
    const tipo   = _inferTipo(p.dsForn)
    const status = _inferStatus(p)
    const matchB = !busca || p.pedido.includes(busca) || p.codForn.includes(busca) || p.dsForn.toLowerCase().includes(busca) || p.empresa.includes(busca)
    const matchS = !fStatus || status === fStatus
    const matchT = !fTipo   || tipo === fTipo
    return matchB && matchS && matchT
  })

  _renderKpis(todos)
  _renderValorStatus(todos)
  _renderTiposProdutos(todos)
  _renderTabela(filtrados)
}

// ── KPIs ──────────────────────────────────────────────────────

function _renderKpis(todos) {
  const aberto   = todos.filter(p => _inferStatus(p) === 'em_andamento').length
  const parcial  = todos.filter(p => _inferStatus(p) === 'parcial').length
  const atrasado = todos.filter(p => p.atraso > 0 && _inferStatus(p) !== 'atendido').length
  const fornSet  = new Set(todos.map(p => p.codForn))
  const totSolic = todos.reduce((s, p) => s + p.solicitada, 0)

  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v }
  set('cpr-stat-valor',  totSolic.toLocaleString('pt-BR') + ' un.')
  set('cpr-stat-aberto', aberto)
  set('cpr-stat-atraso', atrasado)
  set('cpr-stat-forn',   fornSet.size)

  // Ajusta label do primeiro KPI card
  const p1 = document.querySelector('#cpr-stat-valor')?.closest('.stat-card')?.querySelector('p:first-child')
  if (p1) p1.textContent = 'Total Solicitado'
}

// ── Card: Valor de Pedidos por Status ─────────────────────────

function _renderValorStatus(todos) {
  const el = document.getElementById('cpr-valor-status')
  if (!el) return

  const grupos = { em_andamento: 0, parcial: 0, atendido: 0, cancelado: 0 }
  todos.forEach(p => { grupos[_inferStatus(p)] += p.solicitada })

  const total = Object.values(grupos).reduce((s, v) => s + v, 0) || 1
  const ordem = ['em_andamento', 'parcial', 'atendido', 'cancelado']

  el.innerHTML = ordem.map(s => {
    const meta = _CPR_STATUS[s]
    const val  = grupos[s]
    const pct  = Math.round((val / total) * 100)
    return `
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
        <span class="badge ${meta.cls} badge-dot" style="font-size:10px">${meta.label}</span>
        <div>
          <span style="font-size:13px;font-weight:700;color:var(--text);font-variant-numeric:tabular-nums">${val.toLocaleString('pt-BR')} un.</span>
          <span style="font-size:11px;color:var(--sub);margin-left:5px">${pct}%</span>
        </div>
      </div>
      <div style="height:5px;background:var(--neutral-100);border-radius:99px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${meta.cor};border-radius:99px;transition:width .4s ease"></div>
      </div>
    </div>`
  }).join('')

  el.innerHTML += `
    <div style="padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:12px;font-weight:600;color:var(--sub)">Total de itens solicitados</span>
      <span style="font-size:14px;font-weight:700;color:var(--text);font-variant-numeric:tabular-nums">${total.toLocaleString('pt-BR')} un.</span>
    </div>`
}

// ── Card: Tipos de Produtos (Acessórios e Calçados) ───────────

function _renderTiposProdutos(todos) {
  const el = document.getElementById('cpr-tipos-produtos')
  if (!el) return

  const grupos = {}
  todos.forEach(p => {
    const tipo = _inferTipo(p.dsForn)
    if (!['Acessórios', 'Calçados'].includes(tipo)) return   // card mostra só esses 2
    if (!grupos[tipo]) grupos[tipo] = { pedidos: 0, solicitada: 0, pendente: 0, atendida: 0 }
    grupos[tipo].pedidos++
    grupos[tipo].solicitada += p.solicitada
    grupos[tipo].pendente   += p.pendente
    grupos[tipo].atendida   += p.atendida
  })

  const totalSolic = Object.values(grupos).reduce((s, g) => s + g.solicitada, 0) || 1
  const sorted = Object.entries(grupos).sort((a, b) => b[1].solicitada - a[1].solicitada)

  el.innerHTML = sorted.map(([tipo, g]) => {
    const meta = _CPR_TIPO_COR[tipo]
    const pct  = Math.round((g.solicitada / totalSolic) * 100)
    const pctAt = g.solicitada ? Math.round((g.atendida / g.solicitada) * 100) : 0
    return `
    <div style="display:flex;align-items:center;gap:12px">
      <div style="width:36px;height:36px;border-radius:9px;background:${meta.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${meta.cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      </div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <span style="font-size:13px;font-weight:600;color:var(--text)">${tipo}</span>
          <div style="text-align:right;flex-shrink:0;margin-left:8px">
            <span style="font-size:12px;font-weight:700;color:var(--text);font-variant-numeric:tabular-nums">${g.solicitada.toLocaleString('pt-BR')} un.</span>
            <span style="font-size:11px;color:var(--sub);margin-left:4px">${pct}%</span>
          </div>
        </div>
        <div style="height:4px;background:var(--neutral-100);border-radius:99px;overflow:hidden;margin-bottom:5px">
          <div style="height:100%;width:${pct}%;background:${meta.cor};border-radius:99px;transition:width .4s ease"></div>
        </div>
        <div style="display:flex;gap:12px">
          <span style="font-size:11px;color:var(--sub)">${g.pedidos} pedido${g.pedidos !== 1 ? 's' : ''}</span>
          <span style="font-size:11px;color:var(--sub)">${pctAt}% atendido</span>
          <span style="font-size:11px;color:var(--sub)">${g.pendente.toLocaleString('pt-BR')} pendente${g.pendente !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>`
  }).join('')
}

// ── Tabela: Informações Gerais dos Pedidos ────────────────────

function _renderTabela(lista) {
  const tbody   = document.getElementById('cpr-tbody')
  const info    = document.getElementById('cpr-tbl-count')
  const pagInfo = document.getElementById('cpr-pag-info')
  const pagBtns = document.getElementById('cpr-pag-btns')
  if (!tbody) return

  const total = lista.length
  const pages = Math.max(1, Math.ceil(total / _CPR_PER_PAGE))
  if (_cprPage > pages) _cprPage = pages

  const start = (_cprPage - 1) * _CPR_PER_PAGE
  const slice = lista.slice(start, start + _CPR_PER_PAGE)

  if (info) info.textContent = `${total} registro${total !== 1 ? 's' : ''} encontrado${total !== 1 ? 's' : ''}`

  if (!slice.length) {
    tbody.innerHTML = `<tr><td colspan="13" style="text-align:center;padding:3rem;color:var(--sub)">Nenhum registro encontrado com os filtros aplicados.</td></tr>`
  } else {
    tbody.innerHTML = slice.map(p => {
      const status  = _inferStatus(p)
      const tipo    = _inferTipo(p.dsForn)
      const st      = _CPR_STATUS[status]
      const tp      = _CPR_TIPO_COR[tipo] || _CPR_TIPO_COR['Outros']
      const atrasado = p.atraso > 0 && status !== 'atendido'

      return `
      <tr>
        <td style="font-size:13px;font-weight:500">${p.empresa}</td>
        <td style="font-size:13px;font-weight:600;color:var(--navy);font-variant-numeric:tabular-nums">${p.pedido}</td>
        <td style="font-size:12px;color:var(--sub)">${p.codForn}</td>
        <td style="font-size:12px;max-width:200px;line-height:1.3">${p.dsForn}</td>
        <td><span class="badge ${tp.cls}" style="font-size:10px">${tipo}</span></td>
        <td><span class="badge ${st.cls} badge-dot" style="font-size:10px">${st.label}</span></td>
        <td class="num" style="font-variant-numeric:tabular-nums">${p.solicitada}</td>
        <td class="num" style="font-variant-numeric:tabular-nums">${p.atendida || '—'}</td>
        <td class="num" style="font-variant-numeric:tabular-nums;${p.pendente > 0 ? 'color:var(--amber);font-weight:600' : ''}">${p.pendente || '—'}</td>
        <td style="font-size:12px;white-space:nowrap">${p.dtInclusao    || '—'}</td>
        <td style="font-size:12px;white-space:nowrap">${p.dtPrevEntrega || '—'}</td>
        <td style="font-size:12px;white-space:nowrap;${atrasado ? 'color:var(--coral);font-weight:600' : ''}">${p.dtLimEnt || '—'}</td>
        <td class="num" style="${atrasado ? 'color:var(--coral);font-weight:600' : 'color:var(--sub)'}">${p.atraso > 0 ? p.atraso + 'd' : '—'}</td>
      </tr>`
    }).join('')
  }

  // Paginação
  if (pagInfo) pagInfo.textContent = total > 0
    ? `Exibindo ${start + 1}–${Math.min(start + _CPR_PER_PAGE, total)} de ${total}`
    : ''

  if (pagBtns) {
    const btns = []
    btns.push(`<button class="btn btn-ghost btn-xs" onclick="_cprGoPage(${_cprPage - 1})" ${_cprPage === 1 ? 'disabled' : ''}>‹</button>`)
    for (let i = 1; i <= pages; i++) {
      if (pages <= 7 || i === 1 || i === pages || Math.abs(i - _cprPage) <= 1) {
        btns.push(`<button class="btn btn-xs ${i === _cprPage ? 'btn-primary' : 'btn-ghost'}" onclick="_cprGoPage(${i})">${i}</button>`)
      } else if (Math.abs(i - _cprPage) === 2) {
        btns.push(`<span style="padding:0 3px;color:var(--sub);font-size:12px">…</span>`)
      }
    }
    btns.push(`<button class="btn btn-ghost btn-xs" onclick="_cprGoPage(${_cprPage + 1})" ${_cprPage === pages ? 'disabled' : ''}>›</button>`)
    pagBtns.innerHTML = btns.join('')
  }
}

function _cprGoPage(n) {
  const todos   = _comprasLoad()
  const busca   = (document.getElementById('cpr-busca')?.value || '').toLowerCase()
  const fStatus = document.getElementById('cpr-filtro-status')?.value || ''
  const fTipo   = document.getElementById('cpr-filtro-tipo')?.value   || ''
  const filtrados = todos.filter(p => {
    const matchB = !busca || p.pedido.includes(busca) || p.codForn.includes(busca) || p.dsForn.toLowerCase().includes(busca) || p.empresa.includes(busca)
    return matchB && (!fStatus || _inferStatus(p) === fStatus) && (!fTipo || _inferTipo(p.dsForn) === fTipo)
  })
  const pages = Math.max(1, Math.ceil(filtrados.length / _CPR_PER_PAGE))
  _cprPage = Math.max(1, Math.min(n, pages))
  _renderTabela(filtrados)
}
