// app/servicos/suprimentos-procurement/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · Suprimentos & Procurement"
        title="Compras de TI com base em dados, não em achismo."
        subtitle="Escolha de equipamentos, comparativos entre fornecedores e visão de custo total ao longo do tempo."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          A Sapanhos Tech apoia a área de compras e suprimentos na tomada de
          decisão para aquisição de equipamentos, softwares e serviços de TI —
          sempre com visão técnica e financeira combinadas.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Escolha de equipamentos
            </p>
            <ul className="space-y-2">
              <li>• Definição de padrões de máquinas e periféricos.</li>
              <li>• Avaliação de custo-benefício e durabilidade.</li>
              <li>• Apoio na especificação técnica para compras.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Comparativos & Contratos
            </p>
            <ul className="space-y-2">
              <li>• Comparativo técnico entre fornecedores.</li>
              <li>• Análise de propostas comerciais.</li>
              <li>• Visão de TCO (custo total de propriedade).</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Otimizar compras de TI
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
