// app/servicos/consultoria-contratos/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · Consultoria & Contratos"
        title="Tecnologia com base técnica para negociar melhor."
        subtitle="Análise de cenário, desenho de projetos e apoio em contratos de tecnologia para decisões mais seguras."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          Muito antes de assinar um contrato ou aprovar um projeto, é
          fundamental entender o que faz sentido para o momento da empresa.
          A Sapanhos Tech atua como parceiro técnico nessa conversa.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Consultoria
            </p>
            <ul className="space-y-2">
              <li>• Diagnóstico de ambiente e necessidades de TI.</li>
              <li>• Planejamento de curto, médio e longo prazo.</li>
              <li>• Sugestão de soluções e roadmap de modernização.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Contratos
            </p>
            <ul className="space-y-2">
              <li>• Análise técnica de propostas de fornecedores.</li>
              <li>• Apoio em renegociação e renovação de contratos.</li>
              <li>• Relatórios claros para diretoria e tomada de decisão.</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Agendar uma consultoria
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
