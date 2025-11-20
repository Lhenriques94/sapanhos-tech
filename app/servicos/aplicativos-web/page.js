// app/servicos/aplicativos-web/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · Aplicativos & Web"
        title="Aplicativos e sistemas pensados para operação real."
        subtitle="Do conceito à tela: apps iOS, Android e web com foco em experiência, performance e aderência à sua rotina."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          A Sapanhos Tech desenvolve aplicativos e sistemas web com visão
          completa de infraestrutura, usabilidade e manutenção. Não é só
          construir uma tela bonita, é garantir que ela funcione na prática —
          na loja, no campo, no escritório e na diretoria.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Aplicativos
            </p>
            <ul className="space-y-2">
              <li>• iOS, Android e apps web responsivos.</li>
              <li>• Funcionalidades offline para operação em campo.</li>
              <li>• Rotas, logística, condutor particular e operações de varejo.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Sistemas Web
            </p>
            <ul className="space-y-2">
              <li>• Portais internos, dashboards e painéis de gestão.</li>
              <li>• Integração com APIs, ERPs e bancos de dados.</li>
              <li>• Autenticação, perfis de acesso e segurança.</li>
            </ul>
          </div>
        </div>

        <p className="text-xs">
          Cada projeto começa com entendimento de fluxo, processo e objetivo.
          A partir disso, definimos telas, integrações e roadmap de evolução.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Falar sobre um app ou sistema
          </Link>
          <Link
            href="/"
            className="rounded-full border border-sap-border px-5 py-2 tracking-[0.25em] text-sap-muted hover:border-sap-gold hover:text-sap-gold transition-colors uppercase"
          >
            Voltar ao início
          </Link>
        </div>
      </section>
    </main>
  );
}
