/**
 * Cliente TOTVS Moda v2 — exclusivo para as rotas de API do Next.js (server-side).
 * Nunca importar em componentes client ("use client"): usa credenciais secretas.
 *
 * Porte fiel do backend/totvs_client.py (FastAPI). Implementa:
 *  - OAuth2 password grant + refresh automático (token em memória do processo)
 *  - endpoints POST /search (filter + option + paginação)
 *  - normalização de chaves camelCase -> snake_case (casa com o front)
 */

const BASE =
  process.env.TOTVS_BASE_URL ??
  "https://api-gateway.t8671ea.saas.totvsmoda.cloudtotvs.com.br";
const CLIENT_ID = process.env.TOTVS_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.TOTVS_CLIENT_SECRET ?? "";
const USERNAME = process.env.TOTVS_USERNAME ?? "";
const PASSWORD = process.env.TOTVS_PASSWORD ?? "";

const BRANCH_CODE = Number(process.env.TOTVS_BRANCH_CODE ?? "1");
const PAGE_SIZE = Number(process.env.PAGE_SIZE ?? "100");

function parseIntList(value: string | undefined, fallback: number[]): number[] {
  if (!value) return fallback;
  const out = value
    .split(",")
    .map((p) => parseInt(p.trim(), 10))
    .filter((n) => !Number.isNaN(n));
  return out.length ? out : fallback;
}
const PRICE_CODES = parseIntList(process.env.TOTVS_PRICE_CODES, [1]);
const COST_CODES = parseIntList(process.env.TOTVS_COST_CODES, [1]);

export class TotvsAuthError extends Error {}

// ───────────────────────────── normalização de chaves
function camelToSnake(name: string): string {
  return name.replace(/(?<!^)(?=[A-Z])/g, "_").toLowerCase();
}
export function normalizeKeys(value: any): any {
  if (Array.isArray(value)) return value.map(normalizeKeys);
  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) out[camelToSnake(k)] = normalizeKeys(v);
    return out;
  }
  return value;
}

// ───────────────────────────── token (cache em memória do processo Node)
let _token: string | null = null;
let _refreshToken: string | null = null;
let _expiresAt = 0;

async function requestToken(payload: Record<string, string>): Promise<any> {
  const res = await fetch(`${BASE}/api/totvsmoda/authorization/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(payload),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new TotvsAuthError(
      `Falha na autenticação TOTVS (${res.status}): ${await res.text()}`
    );
  }
  return res.json();
}

function storeToken(data: any): void {
  _token = data.access_token;
  _refreshToken = data.refresh_token ?? _refreshToken;
  const expiresIn = Number(data.expires_in ?? 3600);
  // renova 60s antes de expirar, por segurança
  _expiresAt = Date.now() + Math.max(expiresIn - 60, 60) * 1000;
}

async function authenticate(): Promise<void> {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new TotvsAuthError(
      "TOTVS_CLIENT_ID/SECRET ausentes. Configure as variáveis de ambiente na Vercel."
    );
  }
  storeToken(
    await requestToken({
      grant_type: "password",
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      username: USERNAME,
      password: PASSWORD,
    })
  );
}

async function refreshWithRefreshToken(): Promise<void> {
  if (!_refreshToken) return authenticate();
  try {
    storeToken(
      await requestToken({ grant_type: "refresh_token", refresh_token: _refreshToken })
    );
  } catch {
    await authenticate();
  }
}

async function ensureToken(): Promise<string> {
  if (!_token || Date.now() >= _expiresAt) {
    if (_refreshToken) await refreshWithRefreshToken();
    else await authenticate();
  }
  return _token as string;
}

// ───────────────────────────── baixo nível
async function post(path: string, body: any): Promise<any> {
  let token = await ensureToken();
  let res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (res.status === 401) {
    // token rejeitado — força reautenticação
    await authenticate();
    token = await ensureToken();
    res = await fetch(`${BASE}${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  }
  if (!res.ok) {
    throw new Error(`TOTVS ${path} falhou (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

/** Pagina por um endpoint /search e retorna todos os items (chaves normalizadas). */
async function searchAll(
  path: string,
  bodyTemplate: Record<string, any>,
  maxPages?: number
): Promise<any[]> {
  let page = 1;
  const out: any[] = [];
  // proteção contra loop infinito mesmo sem maxPages explícito
  const hardCap = maxPages ?? 50;
  while (true) {
    const body = { ...bodyTemplate, page, pageSize: bodyTemplate.pageSize ?? PAGE_SIZE };
    const data = await post(path, body);
    out.push(...((data.items as any[]) ?? []));
    if (!data.hasNext || page >= hardCap) break;
    page += 1;
  }
  return out.map(normalizeKeys);
}

// ───────────────────────────── filtros
function buildPersonFilter(filters: any): Record<string, any> {
  const out: Record<string, any> = {};
  if (filters.code) out.personCodeList = [Number(filters.code)];
  if (filters.search) out.name = String(filters.search);
  if (filters.tipo === "cliente") out.isCustomer = true;
  else if (filters.tipo === "fornecedor") out.isSupplier = true;
  else if (filters.tipo === "funcionario") out.isEmployee = true;
  return out;
}

function buildProductFilter(filters: any): Record<string, any> {
  const out: Record<string, any> = {};
  if (filters.referenceCode) out.referenceCodeList = [String(filters.referenceCode)];
  if (filters.productCode) out.productCodeList = [Number(filters.productCode)];
  if (filters.search) out.productName = String(filters.search);
  return out;
}

// ───────────────────────────── métodos públicos
export async function health(): Promise<any> {
  await ensureToken();
  return { ok: true, branch_code: BRANCH_CODE };
}

export async function getPessoas(filters: any = {}): Promise<any[]> {
  const body = {
    filter: buildPersonFilter(filters),
    expand: "phones,addresses,emails,classifications",
  };
  const individuals = await searchAll(
    "/api/totvsmoda/person/v2/individuals/search",
    body
  );
  const legal = await searchAll(
    "/api/totvsmoda/person/v2/legal-entities/search",
    body
  );
  return [...individuals, ...legal];
}

export async function getReferencias(filters: any = {}): Promise<any[]> {
  return searchAll("/api/totvsmoda/product/v2/references/search", {
    filter: buildProductFilter(filters),
    option: { branchInfoCode: BRANCH_CODE },
    expand: "details,classifications,referenceCategories",
  });
}

export async function getProdutos(filters: any = {}): Promise<any[]> {
  return searchAll("/api/totvsmoda/product/v2/products/search", {
    filter: buildProductFilter(filters),
    option: { branchInfoCode: BRANCH_CODE, isFatherProductWithChildren: false },
  });
}

export async function getPrecoVenda(filters: any = {}): Promise<any[]> {
  return searchAll("/api/totvsmoda/product/v2/prices/search", {
    filter: buildProductFilter(filters),
    option: {
      prices: [
        { branchCode: BRANCH_CODE, priceCodeList: PRICE_CODES, isPromotionalPrice: true },
      ],
    },
  });
}

export async function getBalanco(filters: any = {}): Promise<any[]> {
  return searchAll("/api/totvsmoda/product/v2/balances/search", {
    filter: buildProductFilter(filters),
    option: { stocks: [{ branchCode: BRANCH_CODE, stockCodeList: [1] }] },
  });
}

export async function getPedidosCompra(filters: any = {}): Promise<any[]> {
  const filter: Record<string, any> = {};
  if (filters.supplierCode) filter.supplierCodeList = [Number(filters.supplierCode)];
  if (filters.status !== undefined && filters.status !== null)
    filter.statusList = [Number(filters.status)];
  return searchAll("/api/totvsmoda/purchase-order/v2/search", {
    filter,
    expand: "items",
  });
}

export async function getDuplicatas(filters: any = {}): Promise<any[]> {
  const filter: Record<string, any> = {};
  if (filters.supplierCode) filter.personCodeList = [Number(filters.supplierCode)];
  return searchAll(
    "/api/totvsmoda/financial-panel/v2/open-amount-document/search",
    { filter }
  );
}

/** Paginação em memória, no mesmo formato que o backend FastAPI retornava. */
export function paginate(items: any[], page = 1, size = 50) {
  const start = (page - 1) * size;
  return {
    items: items.slice(start, start + size),
    total: items.length,
    page,
    size,
    source: "api",
  };
}
