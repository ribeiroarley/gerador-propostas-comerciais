import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[var(--app-bg)] flex flex-col items-center justify-center p-6 text-center">
      <div className="paper p-12 rounded-3xl max-w-lg w-full shadow-2xl border border-[var(--border-soft)]">
        <h1 className="text-6xl font-display font-bold text-[var(--accent)] mb-6">404</h1>
        <h2 className="text-2xl font-bold mb-4">Proposta não encontrada</h2>
        <p className="text-[var(--ink-dim)] mb-10">
          A proposta que você tentou acessar não existe ou não está mais salva neste navegador. Lembre-se que as propostas ficam salvas apenas no seu aparelho (localStorage).
        </p>
        <Link 
          to="/" 
          className="inline-block bg-[var(--accent)] text-black font-bold px-8 py-3 rounded-full hover:opacity-90"
        >
          Criar nova proposta
        </Link>
      </div>
    </div>
  );
}
