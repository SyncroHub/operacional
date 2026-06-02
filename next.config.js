/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    // As rotas de dados (pessoas, produtos, compras, balanço, financeiro) são
    // servidas por route handlers em app/api/* que chamam a TOTVS direto.
    //
    // Só proxiamos /api/* para um backend externo se API_BASE_URL estiver
    // explicitamente definido (ex.: quando o FastAPI estiver hospedado).
    // Sem ele (caso da Vercel só-web), não há rewrite: route handlers atendem
    // e os endpoints sem handler (ex.: /api/regras) caem no fallback offline.
    const apiBase = process.env.API_BASE_URL;
    if (!apiBase) return [];
    return [{ source: "/api/:path*", destination: `${apiBase}/api/:path*` }];
  },
};

module.exports = nextConfig;
