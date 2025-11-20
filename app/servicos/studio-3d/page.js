// app/servicos/studio-3d/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · 3D Studio"
        title="Prototipagem 3D alinhada com a sua operação."
        subtitle="Modelos 3D pensados para FDM, com cálculo de filamento, tempo, energia e custo aproximado."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          A Sapanhos Tech usa impressão 3D como ferramenta de teste, validação
          e até produção de pequenas séries: desde branding (chaveiros,
          logotipos em relevo) até peças funcionais.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Modelagem & Arquivos
            </p>
            <ul className="space-y-2">
              <li>• Modelagem de peças, logotipos e produtos.</li>
              <li>• Arquivos STL otimizados para impressão FDM.</li>
              <li>• Ajustes de relevo, base e espessura.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Orçamento & Custos
            </p>
            <ul className="space-y-2">
              <li>• Cálculo de gramas e metros de filamento.</li>
              <li>• Estimativa de tempo de impressão.</li>
              <li>• Custo aproximado com energia e depreciação.</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Falar sobre um projeto 3D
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
