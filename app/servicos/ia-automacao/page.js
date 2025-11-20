// app/servicos/ia-automacao/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · IA & Automação"
        title="Agentes inteligentes conectados ao seu negócio."
        subtitle="Automatize atendimento, fluxos internos, análise de dados e decisões operacionais com agentes de IA desenhados para a realidade da sua empresa."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          A Sapanhos Tech projeta agentes de IA alinhados ao dia a dia da sua
          operação: atendimento, suporte interno, compras, varejo, logística e
          muito mais. A ideia não é ter “mais um chatbot genérico”, e sim
          inteligência aplicada ao seu contexto.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5 text-xs">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Atendimento & Clientes
            </p>
            <ul className="space-y-2">
              <li>• Chatbots avançados com histórico e contexto.</li>
              <li>• Respostas técnicas baseadas em documentação real.</li>
              <li>• Triagem automática de dúvidas e abertura de chamados.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5 text-xs">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Operação & TI
            </p>
            <ul className="space-y-2">
              <li>• Agentes internos para equipe de TI e suporte.</li>
              <li>• Sugestão de scripts, playbooks e procedimentos.</li>
              <li>• Análise de chamados para identificar gargalos.</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 rounded-3xl border border-sap-border bg-sap-surface/60 p-5 text-xs">
          <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
            Integrações
          </p>
          <ul className="space-y-2">
            <li>• Conectores com bancos de dados, ERPs e planilhas.</li>
            <li>• Integração com APIs e sistemas legados.</li>
            <li>• Logs e relatórios para diretoria e gestão.</li>
          </ul>
        </div>

        <p className="mt-6 text-xs text-sap-muted">
          Cada agente é desenhado em cima da sua realidade, com testes,
          ajustes e acompanhamento. A ideia é que a IA vire parte da sua
          operação – e não um brinquedo desconectado do dia a dia.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Falar sobre IA na minha empresa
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
