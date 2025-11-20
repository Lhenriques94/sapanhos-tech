// app/servicos/infraestrutura-seguranca/page.js

import Link from "next/link";
import { SectionHeader } from "../../../components/SectionHeader";

export default function ServicePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28 md:pt-32">
      <SectionHeader
        kicker="Serviços · Infraestrutura & Segurança"
        title="Cabo, rack, servidor, loja e nuvem sob a mesma visão."
        subtitle="Desenho, documentação e suporte para ambientes de TI que precisam funcionar todo dia, não só na teoria."
      />

      <section className="mt-8 space-y-6 text-sm text-sap-muted">
        <p>
          Experiência prática com varejo, múltiplas lojas, links, VPNs, ativos
          de rede, servidores e usuários. A Sapanhos Tech ajuda a colocar ordem
          na casa, documentar o ambiente e definir um caminho de evolução.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Redes & Servidores
            </p>
            <ul className="space-y-2">
              <li>• Unifi, Mikrotik, Cisco e Dell.</li>
              <li>• Servidores Windows e Linux, AD, Azure.</li>
              <li>• VPNs, VLANs, Wi-Fi corporativo e políticas de acesso.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sap-border bg-sap-surface/70 p-5">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.25em] text-sap-muted">
              Segurança & Monitoramento
            </p>
            <ul className="space-y-2">
              <li>• Backup, governança e recuperação de desastres.</li>
              <li>• Monitoramento com Zabbix e alertas proativos.</li>
              <li>• Suporte ao usuário, GLPI e SLAs definidos.</li>
            </ul>
          </div>
        </div>

        <p className="text-xs">
          A ideia é ter um ambiente previsível, documentado e pronto para
          crescer — sem ficar refém de “gambiarras” e conhecimento perdido.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/#contato"
            className="rounded-full bg-sap-foreground px-6 py-2 tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors uppercase"
          >
            Avaliar minha infraestrutura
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
