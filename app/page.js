"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "../components/Logo";
import { SectionHeader } from "../components/SectionHeader";

const navItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#ia", label: "IA & Automação" },
  { href: "#infra", label: "Infraestrutura" },
  { href: "#studio3d", label: "3D Studio" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem("sap-theme")
        : null;
    const initial =
      stored === "light" || stored === "dark" ? stored : "dark";
    setTheme(initial);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", initial);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", next);
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem("sap-theme", next);
    }
  };

  return (
    <div className="min-h-screen bg-sap-bg text-sap-foreground">
      {/* NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all ${
          scrolled
            ? "bg-sap-surface/80 backdrop-blur border-b border-sap-border"
            : "bg-gradient-to-b from-sap-bg/95 via-sap-bg/40 to-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* LOGO CLICÁVEL PARA HOME */}
          <Link href="/" aria-label="Voltar para a página inicial">
            <Logo />
          </Link>

          <div className="hidden items-center gap-6 text-xs md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="uppercase tracking-[0.25em] text-sap-muted hover:text-sap-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-sap-border bg-sap-surface/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-sap-muted hover:border-sap-gold hover:text-sap-gold transition-colors"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <a
              href="#contato"
              className="hidden rounded-full border border-sap-border bg-sap-surface px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-sap-foreground hover:border-sap-gold hover:text-sap-gold md:inline-flex"
            >
              Consultoria
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <main className="relative mx-auto flex max-w-6xl flex-col gap-32 px-6 pb-24 pt-28 md:pt-40">
        <section className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
          {/* Background / video */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 opacity-50 mix-blend-screen">
              <div className="relative h-full w-full">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/hero-poster.jpg"
                >
                  <source src="/hero-loop.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-[-10rem] h-64 bg-gradient-to-t from-black via-transparent" />
          </div>

          <div className="relative animate-hero-fade">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-sap-muted">
              Tecnologia • Infraestrutura • IA • 3D
            </p>
            <h1 className="mb-4 text-4xl font-light tracking-tight text-sap-foreground md:text-5xl lg:text-6xl">
              Você sonha.{" "}
              <span className="font-semibold text-sap-gold">
                A gente entrega.
              </span>
            </h1>
            <p className="mb-4 max-w-xl text-sm text-sap-muted">
              SAPANHOS TECH é um estúdio de tecnologia que une infraestrutura de
              TI, agentes de IA, desenvolvimento de aplicativos, soluções em
              nuvem e estúdio 3D para transformar ideias em sistemas reais,
              seguros e escaláveis.
            </p>
            <p className="mb-8 max-w-xl text-[0.8rem] italic text-sap-muted">
              Uma empresa movida por tecnologia, experiência e inteligência
              artificial avançada.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#servicos"
                className="rounded-full bg-sap-foreground px-6 py-2 text-xs font-medium uppercase tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors"
              >
                Ver serviços
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-xs text-sap-muted md:grid-cols-4">
              <div className="border-l border-sap-border pl-3">
                <p className="text-[0.65rem] uppercase tracking-[0.2em]">
                  Infraestrutura
                </p>
                <p>Redes, servidores & segurança</p>
              </div>
              <div className="border-l border-sap-border pl-3">
                <p className="text-[0.65rem] uppercase tracking-[0.2em]">
                  Aplicativos
                </p>
                <p>iOS, Android & Web</p>
              </div>
              <div className="border-l border-sap-border pl-3">
                <p className="text-[0.65rem] uppercase tracking-[0.2em]">
                  IA & Automação
                </p>
                <p>Agentes inteligentes sob medida</p>
              </div>
              <div className="border-l border-sap-border pl-3">
                <p className="text-[0.65rem] uppercase tracking-[0.2em]">
                  3D Studio
                </p>
                <p>Modelagem & impressão 3D</p>
              </div>
            </div>
          </div>

          {/* Card lateral */}
          <div className="relative animate-hero-fade-delayed">
            <div className="relative overflow-hidden rounded-3xl border border-sap-border/60 bg-gradient-to-br from-sap-surface/80 via-sap-surface/60 to-sap-surface/20 p-5 shadow-sap-card backdrop-blur">
              <div className="mb-4 flex items-center justify-between text-[0.65rem] text-sap-muted">
                <span className="uppercase tracking-[0.25em]">
                  Sapanhos Tech Console
                </span>
                <span>v2025.01</span>
              </div>

              <div className="space-y-3 text-xs">
                <StatusRow
                  label="Infraestrutura & Redes"
                  value="Operacional"
                  accent="green"
                />
                <StatusRow
                  label="Agentes de IA"
                  value="Ativos em produção"
                  accent="blue"
                />
                <StatusRow
                  label="Aplicativos & Web"
                  value="Em evolução contínua"
                  accent="gold"
                />
                <StatusRow
                  label="3D Studio"
                  value="Fila de prototipagem"
                  accent="purple"
                />
              </div>

              <div className="mt-6 rounded-2xl border border-sap-border/60 bg-sap-surface/60 p-4 text-xs">
                <p className="mb-1 text-[0.65rem] uppercase tracking-[0.25em] text-sap-muted">
                  Próxima entrega
                </p>
                <p className="text-sap-foreground">
                  Otimização de redes, app de roteirização com IA embarcada e
                  protótipo 3D para validação de produto.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section id="servicos" className="space-y-10">
          <SectionHeader
            kicker="Serviços"
            title="Consultoria completa em tecnologia, do cabo ao código."
            subtitle="Uma visão 360º: infraestrutura, desenvolvimento, IA, 3D, suprimentos e gestão."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard
              title="Agentes de IA & Automação"
              link="/servicos/ia-automacao"
              items={[
                "Chatbots avançados para atendimento e suporte interno",
                "Assistentes para operações de varejo, logística e compras",
                "Fluxos inteligentes para redução de tarefas manuais",
                "Integração com sistemas existentes e APIs",
              ]}
            />
            <ServiceCard
              title="Aplicativos & Web"
              link="/servicos/aplicativos-web"
              items={[
                "Aplicativos iOS, Android e Web responsivos",
                "Apps offline para operação em campo e lojas",
                "Soluções como roteirização, condutor particular e logística",
                "Portais internos, dashboards e painéis administrativos",
              ]}
            />
            <ServiceCard
              title="Infraestrutura & Segurança"
              link="/servicos/infraestrutura-seguranca"
              items={[
                "Redes corporativas com Unifi, Mikrotik, Cisco e Dell",
                "Servidores Windows & Linux, Active Directory, Azure",
                "Políticas de backup, governança e segurança",
                "Monitoramento, suporte ao usuário e gestão de chamados",
              ]}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard
              title="Consultoria & Contratos"
              link="/servicos/consultoria-contratos"
              items={[
                "Desenho de projetos de TI para expansão e modernização",
                "Análise e gestão de contratos de tecnologia",
                "Acompanhamento técnico em negociações",
                "Relatórios para diretoria e tomada de decisão",
              ]}
            />
            <ServiceCard
              title="Suprimentos & Procurement"
              link="/servicos/suprimentos-procurement"
              items={[
                "Suporte na escolha de equipamentos e materiais",
                "Comparativo técnico entre fornecedores",
                "Análise de custo-benefício e roadmap de renovação",
                "Apoio em processos de compra e licitações",
              ]}
            />
            <ServiceCard
              title="Estúdio 3D"
              link="/servicos/studio-3d"
              items={[
                "Modelagem de peças, logotipos e produtos",
                "Criação de cortadores, chaveiros e protótipos",
                "Arquivos STL prontos para impressão",
                "Simulação de custo de material, energia e tempo",
              ]}
            />
          </div>
        </section>

        {/* IA & AUTOMAÇÃO */}
        <section id="ia" className="space-y-8">
          <SectionHeader
            kicker="IA & Automação"
            title="Agentes inteligentes conectados ao seu negócio."
            subtitle="Automatize atendimento, fluxos internos, análise de dados e decisões operacionais."
          />

          <div className="grid gap-6 md:grid-cols-[1.3fr_minmax(0,1fr)] md:items-center">
            <div className="space-y-4 text-sm text-sap-muted">
              <p>
                A Sapanhos Tech projeta agentes de IA alinhados ao dia a dia da
                sua empresa: atendimento, suporte, operações, compras, varejo,
                logística e muito mais. Desde o desenho da jornada até a
                integração com seus sistemas.
              </p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sap-gold" />
                  <span>
                    Atendimento automatizado para clientes, com histórico e
                    contexto.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sap-gold" />
                  <span>
                    Agentes internos para equipe de TI: documentação, scripts e
                    procedimentos.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sap-gold" />
                  <span>
                    Conectores com bancos de dados, ERPs, planilhas e APIs.
                  </span>
                </li>
              </ul>
              <Link
                href="/servicos/ia-automacao"
                className="inline-flex text-[0.75rem] text-sap-gold underline underline-offset-4"
              >
                Ver detalhes do serviço de IA & automação
              </Link>
            </div>

            <div className="rounded-3xl border border-sap-border bg-sap-surface p-5 text-xs shadow-sap-card">
              <p className="mb-4 text-[0.65rem] uppercase tracking-[0.25em] text-sap-muted">
                Cenário simulado · Fluxo inteligente
              </p>
              <div className="space-y-3">
                <PseudoLog
                  label="Suporte TI"
                  text="Agente de IA categorizou chamados e sugeriu scripts de correção."
                />
                <PseudoLog
                  label="Compras TI"
                  text="Sugestão de renovação de parque com base em idade e falhas dos equipamentos."
                />
                <PseudoLog
                  label="Operação"
                  text="Análise de tickets indica gargalos em horários de pico · agente sugere redistribuição de recursos."
                />
              </div>
            </div>
          </div>
        </section>

        {/* INFRAESTRUTURA */}
        <section id="infra" className="space-y-8">
          <SectionHeader
            kicker="Infraestrutura & Suporte"
            title="Cabo, rack, servidor, loja física e nuvem na mesma linha de raciocínio."
            subtitle="Da matriz às filiais: redes, servidores, usuários e dispositivos sob controle."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 text-sm text-sap-muted">
              <p>
                Experiência prática com ambientes complexos de varejo e
                corporativo: múltiplas lojas, links, VPNs, ativos de rede,
                balanças, caixas, impressoras e computadores.
              </p>
              <p>
                A Sapanhos Tech atua no desenho, documentação e suporte da
                infraestrutura, garantindo estabilidade, segurança e
                previsibilidade.
              </p>

              <div className="grid gap-3 text-xs md:grid-cols-2">
                <InfraBadge
                  title="Redes & Wi-Fi"
                  description="Unifi, Mikrotik, Cisco e Dell em topologias otimizadas."
                />
                <InfraBadge
                  title="Servidores & AD"
                  description="Windows, Linux, Active Directory, Azure, backup e governança."
                />
                <InfraBadge
                  title="Suporte ao usuário"
                  description="Atendimento estruturado, GLPI, SLA e tratativas claras."
                />
                <InfraBadge
                  title="Monitoramento & Zabbix"
                  description="Dashboards e alertas contínuos sobre saúde dos ativos."
                />
              </div>

              <p className="text-[0.7rem] text-sap-muted/80">
                <span className="font-semibold text-sap-foreground">
                  SLA padrão:
                </span>{" "}
                até 3 dias úteis. Atendimentos em{" "}
                <span className="underline">finais de semana e feriados</span>{" "}
                são classificados como urgentes e possuem tarifa diferenciada.
              </p>
            </div>

            <div className="rounded-3xl border border-sap-border bg-gradient-to-br from-sap-surface via-sap-surface/60 to-sap-surface/20 p-5 text-xs shadow-sap-card">
              <p className="mb-3 text-[0.65rem] uppercase tracking-[0.25em] text-sap-muted">
                Painel de operação · Exemplo
              </p>
              <div className="space-y-2">
                <InfraRow label="Data center principal" status="Estável" />
                <InfraRow
                  label="Link MPLS matriz"
                  status="Latência elevada"
                />
                <InfraRow label="Firewall perimetral" status="OK" />
                <InfraRow
                  label="Servidor de arquivos"
                  status="Backup em execução"
                />
                <InfraRow
                  label="Monitoramento Zabbix"
                  status="Todos os hosts verdes"
                />
              </div>
              <p className="mt-4 text-[0.7rem] text-sap-muted">
                Equipamentos são fornecidos pela empresa contratante. A
                Sapanhos Tech realiza diagnóstico, suporte e, em caso de
                avaria, orienta a troca ou recolhimento conforme contrato.{" "}
                <span className="font-semibold text-sap-foreground">
                  Não é realizada manutenção física em hardware queimado.
                </span>
                <br />
                <span className="mt-1 block">
                  Monitoramento contínuo através de ferramentas como Zabbix,
                  com alertas proativos para a equipe de TI.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* 3D STUDIO */}
        <section id="studio3d" className="space-y-8">
          <SectionHeader
            kicker="3D Studio"
            title="Prototipagem 3D alinhada à sua operação."
            subtitle="Do desenho ao STL pronto para impressão: branding, produtos, peças e testes."
          />

          <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">
            <div className="space-y-4 text-sm text-sap-muted">
              <p>
                Desenvolvimento de modelos 3D com foco em aplicação prática:
                cortadores, chaveiros, peças técnicas, logotipos em relevo e
                componentes sob medida.
              </p>
              <ul className="space-y-2 text-xs">
                <li>• Arquivos STL pensados para FDM.</li>
                <li>• Cálculo de consumo de filamento, energia e tempo.</li>
                <li>
                  • Ajustes de espessura, relevo e base para melhor impressão.
                </li>
                <li>
                  • Possibilidade de integração com sistemas de orçamento.
                </li>
              </ul>
              <Link
                href="/servicos/studio-3d"
                className="inline-flex text-[0.75rem] text-sap-gold underline underline-offset-4"
              >
                Ver detalhes do estúdio 3D
              </Link>
            </div>

            <div className="rounded-3xl border border-sap-border bg-sap-surface/80 p-5 text-xs shadow-sap-card">
              <p className="mb-3 text-[0.65rem] uppercase tracking-[0.25em] text-sap-muted">
                Exemplo de orçamento · 3D
              </p>
              <div className="space-y-2">
                <PseudoLog
                  label="Modelo"
                  text="Carcaça para dispositivo IoT com encaixe de parafusos."
                />
                <PseudoLog
                  label="Filamento"
                  text="38 g · 12,4 m de uso."
                />
                <PseudoLog
                  label="Tempo"
                  text="2h 15min de impressão."
                />
                <PseudoLog
                  label="Custo"
                  text="Cálculo automático considerando filamento, energia e depreciação da impressora."
                />
              </div>
            </div>
          </div>
        </section>

        {/* PORTFÓLIO */}
        <section id="portfolio" className="space-y-8">
          <SectionHeader
            kicker="Portfólio"
            title="Projetos que conectam tecnologia com operação real."
            subtitle="Alguns exemplos de soluções e áreas onde podemos atuar."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <PortfolioCard
              title="Entrega Fácil"
              description="Sistema de roteirização com foco em logística, otimização de rotas e experiência em campo."
              tag="Aplicativo & Web"
            />
            <PortfolioCard
              title="Condutor Fácil"
              description="Aplicativo para motoristas particulares com foco em proximidade, segurança e controle."
              tag="Aplicativo"
            />
            <PortfolioCard
              title="Rota Fácil"
              description="Plataforma de rotas inteligentes, com possibilidade de IA para sugerir trajetos ideais."
              tag="SaaS Logístico"
            />
            <PortfolioCard
              title="Infraestrutura Varejo"
              description="Desenho de redes, Wi-Fi, servidores e políticas para múltiplas lojas em operação."
              tag="Infraestrutura"
            />
            <PortfolioCard
              title="Agentes de IA Internos"
              description="Assistentes para TI, compras e diretoria, entregando respostas técnicas em segundos."
              tag="IA & Automação"
            />
            <PortfolioCard
              title="Sapanhos 3D"
              description="Criação de modelos 3D sob medida, alinhados à marca e à necessidade de cada cliente."
              tag="3D Studio"
            />
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="space-y-8">
          <SectionHeader
            kicker="Contato"
            title="Pronto para conversar sobre o seu próximo projeto?"
            subtitle="Descreva sua necessidade e receba uma visão completa de como a Sapanhos Tech pode ajudar."
          />

          <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start">
            <form className="space-y-4 rounded-3xl border border-sap-border bg-sap-surface/70 p-6 text-sm shadow-sap-card">
              <Field label="Nome completo" id="nome" />
              <Field label="Empresa" id="empresa" />
              <Field label="Telefone" id="telefone" />
              <Field type="email" label="E-mail" id="email" />
              <div>
                <label
                  htmlFor="tipo"
                  className="mb-1 block text-xs uppercase tracking-[0.25em] text-sap-muted"
                >
                  Tipo de serviço
                </label>
                <select
                  id="tipo"
                  className="w-full rounded-xl border border-sap-border bg-sap-bg px-3 py-2 text-xs outline-none focus:border-sap-gold"
                >
                  <option>Selecione...</option>
                  <option>Infraestrutura & Suporte</option>
                  <option>Desenvolvimento de App/Site</option>
                  <option>IA & Automação</option>
                  <option>Suprimentos & Contratos</option>
                  <option>3D Studio</option>
                  <option>Outro</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="descricao"
                  className="mb-1 block text-xs uppercase tracking-[0.25em] text-sap-muted"
                >
                  Descreva seu projeto
                </label>
                <textarea
                  id="descricao"
                  rows={4}
                  className="w-full rounded-xl border border-sap-border bg-sap-bg px-3 py-2 text-xs outline-none focus:border-sap-gold"
                  placeholder="Conte como é sua operação hoje e onde quer chegar..."
                />
              </div>

              <button
                type="submit"
                className="mt-3 w-full rounded-full bg-sap-foreground px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sap-bg hover:bg-sap-gold hover:text-sap-bg transition-colors"
              >
                Enviar mensagem
              </button>

              <p className="mt-2 text-[0.7rem] text-sap-muted">
                Ao enviar, você autoriza o contato da Sapanhos Tech para falar
                sobre seu projeto. Sem spam, sem lista de e-mail automática.
              </p>
            </form>

            <div className="space-y-4 text-xs text-sap-muted">
              <p className="text-sm text-sap-foreground">
                Cada projeto é tratado como único. O foco é entender sua
                realidade, seus gargalos e seus objetivos — e só então sugerir
                a solução certa.
              </p>
              <div className="space-y-1">
                <p className="text-[0.7rem] uppercase tracking-[0.25em]">
                  Canais diretos
                </p>
                <p>• Instagram: @sapanhostech</p>
                <p>• WhatsApp: (31) 97201-7620</p>
                <p>• E-mail: lucashsapanhos@gmail.com</p>
                <p>• LinkedIn: Lucas Henrique Sapanhos</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="https://wa.me/5531972017620"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-sap-gold px-4 py-2 text-[0.75rem] uppercase tracking-[0.2em] text-sap-gold hover:bg-sap-gold hover:text-sap-bg transition-colors"
                >
                  WhatsApp
                </a>

                <a
                  href="https://www.instagram.com/sapanhostech"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-sap-border px-4 py-2 text-[0.75rem] uppercase tracking-[0.2em] text-sap-muted hover:border-sap-gold hover:text-sap-gold transition-colors"
                >
                  Instagram
                </a>

                <a
                  href="https://www.linkedin.com/in/lucas-henrique-sapanhos-0574a3203/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-sap-border px-4 py-2 text-[0.75rem] uppercase tracking-[0.2em] text-sap-muted hover:border-sap-gold hover:text-sap-gold transition-colors"
                >
                  LinkedIn
                </a>
              </div>
              <div className="space-y-1">
                <p className="text-[0.7rem] uppercase tracking-[0.25em]">
                  Consultoria
                </p>
                <p>
                  É possível iniciar com uma consultoria pontual para avaliar
                  infraestrutura, apps, IA ou 3D, e depois evoluir para um
                  projeto mais amplo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 border-t border-sap-border pt-6 text-[0.7rem] text-sap-muted">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <p>
              Sapanhos Tech © {new Date().getFullYear()} · Tecnologia elegante
              que funciona.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/sapanhostech"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sap-gold"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/5531972017620"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sap-gold"
              >
                WhatsApp
              </a>
              <a
                href="mailto:lucashsapanhos@gmail.com"
                className="hover:text-sap-gold"
              >
                E-mail
              </a>
              <a
                href="https://www.linkedin.com/in/lucas-henrique-sapanhos-0574a3203/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sap-gold"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ========== COMPONENTES MENORES ========== */

function ServiceCard({ title, items, link }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-sap-border bg-sap-surface/60 p-5 text-xs shadow-sap-card">
      <div className="flex-1">
        <h3 className="mb-3 text-sm font-semibold text-sap-foreground">
          {title}
        </h3>
        <ul className="space-y-2 text-sap-muted">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sap-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {link && (
        <Link
          href={link}
          className="mt-4 inline-flex text-[0.7rem] text-sap-gold underline underline-offset-4"
        >
          Ver mais detalhes
        </Link>
      )}
    </div>
  );
}

function StatusRow({ label, value, accent }) {
  const colorMap = {
    green: "bg-emerald-400",
    blue: "bg-sky-400",
    gold: "bg-sap-gold",
    purple: "bg-violet-400",
  };
  return (
    <div className="flex items-center justify-between rounded-2xl border border-sap-border/70 bg-sap-surface/70 px-3 py-2">
      <span className="text-[0.7rem] text-sap-muted">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${colorMap[accent]}`} />
        <span className="text-[0.7rem] text-sap-foreground">{value}</span>
      </div>
    </div>
  );
}

function PseudoLog({ label, text }) {
  return (
    <div className="rounded-2xl border border-sap-border/70 bg-sap-bg/80 px-3 py-2">
      <p className="text-[0.65rem] uppercase tracking-[0.25em] text-sap-muted">
        {label}
      </p>
      <p className="mt-1 text-[0.75rem] text-sap-foreground">{text}</p>
    </div>
  );
}

function InfraRow({ label, status }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-sap-border/70 bg-sap-surface/70 px-3 py-2">
      <span className="text-[0.75rem] text-sap-foreground">{label}</span>
      <span className="text-[0.7rem] text-sap-muted">{status}</span>
    </div>
  );
}

function InfraBadge({ title, description }) {
  return (
    <div className="rounded-2xl border border-sap-border bg-sap-surface/70 p-3">
      <p className="text-[0.75rem] font-semibold text-sap-foreground">
        {title}
      </p>
      <p className="mt-1 text-[0.7rem] text-sap-muted">{description}</p>
    </div>
  );
}

function PortfolioCard({ title, description, tag }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-sap-border bg-sap-surface/70 p-5 text-xs shadow-sap-card">
      <div className="space-y-2">
        <p className="text-[0.6rem] uppercase tracking-[0.25em] text-sap-muted">
          {tag}
        </p>
        <h3 className="text-sm font-semibold text-sap-foreground">{title}</h3>
        <p className="text-sap-muted">{description}</p>
      </div>
      <div className="mt-4 text-[0.7rem] text-sap-gold">
        Ver detalhes (em breve)
      </div>
    </div>
  );
}

function Field({ label, id, type = "text" }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-xs uppercase tracking-[0.25em] text-sap-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="w-full rounded-xl border border-sap-border bg-sap-bg px-3 py-2 text-xs outline-none focus:border-sap-gold"
      />
    </div>
  );
}
