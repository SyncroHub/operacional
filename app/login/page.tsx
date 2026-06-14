"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import NodesIllustration from "@/components/NodesIllustration";
import { getSession, setSession } from "@/lib/session";

const USUARIO_PADRAO = {
  email: "joao.silva@syncrohub.com.br",
  senha: "Syncro@2026",
};

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="2,4 12,13 22,4" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {open ? (
        <>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      )}
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState(USUARIO_PADRAO.email);
  const [senha, setSenha] = useState(USUARIO_PADRAO.senha);
  const [error, setError] = useState(false);

  // Redireciona se já há sessão ativa.
  useEffect(() => {
    if (getSession()) router.replace("/dashboard");
  }, [router]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() === USUARIO_PADRAO.email && senha === USUARIO_PADRAO.senha) {
      setError(false);
      setSession({ email: email.trim() });
      router.push("/dashboard");
    } else {
      setError(true);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-800 via-navy-800 to-navy-950 p-6">
      <div className="flex w-full max-w-[960px] min-h-[560px] overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* ── Coluna esquerda ── */}
        <div className="hidden md:flex basis-[45%] flex-col items-center justify-center gap-6 bg-gradient-to-br from-navy-700 to-navy-950 p-12 text-center text-white">
          <div className="text-3xl font-bold tracking-tight">
            Syncro<span className="text-brand-500">hub</span>
          </div>
          <h1 className="text-3xl font-bold leading-tight">Bem-vindo de volta</h1>
          <p className="max-w-[300px] text-sm text-navy-100">
            Seus dados estão no ERP e nem sempre o operacional é o vilão da história.
            A SyncroHUB intercepta antes do estrago sem dramatizar o que já passou.
          </p>
          <NodesIllustration className="h-64 w-auto" />
        </div>

        {/* ── Coluna direita ── */}
        <div className="flex flex-1 flex-col justify-center gap-6 p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-navy-700">Entrar</h2>
          <form className="flex flex-col gap-5" onSubmit={handleLogin} noValidate>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="form-label">Email</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                  <MailIcon />
                </span>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Digite seu email"
                  className="h-12 rounded-xl pl-11 text-base"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="senha" className="form-label">Senha</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                  <LockIcon />
                </span>
                <Input
                  id="senha"
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Digite sua senha"
                  className="h-12 rounded-xl pl-11 pr-11 text-base"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
                <button
                  type="button"
                  aria-label="Mostrar ou ocultar senha"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-navy-700"
                >
                  <EyeIcon open={!showPw} />
                </button>
              </div>
            </div>

            {error && (
              <p className="-mt-2 text-sm text-coral-600">Email ou senha incorretos.</p>
            )}

            <Button type="submit" variant="accent" size="lg" className="w-full">
              Entrar
            </Button>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="-mt-1 block text-center text-sm font-medium text-brand-600 hover:underline"
            >
              Esqueceu a senha?
            </a>
          </form>
        </div>
      </div>
    </div>
  );
}
