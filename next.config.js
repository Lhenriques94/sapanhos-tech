/** Site em páginas prontas (pasta public). O Next só entrega cada página no endereço certo. */
const paginas = ["cameras", "compras", "consultoria", "contato", "corporativo", "eletrica", "empresas", "estudio-3d", "exclusive-go", "ia", "iphone-barato", "la-belle", "privacidade", "quem-somos", "redes", "saploc", "servicos", "servidores", "sistemas", "starlink", "ti-terceirizada"];

/** @type {import('next').NextConfig} */
module.exports = {
  trailingSlash: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/inicio.html" },
        ...paginas.map((p) => ({ source: `/${p}/`, destination: `/${p}.html` })),
      ],
    };
  },
  // endereços do site antigo
  async redirects() {
    return [
      ["ia-automacao", "ia"],
      ["aplicativos-web", "sistemas"],
      ["infraestrutura-seguranca", "servidores"],
      ["consultoria-contratos", "consultoria"],
      ["suprimentos-procurement", "compras"],
      ["studio-3d", "estudio-3d"],
    ].map(([de, para]) => ({ source: `/servicos/${de}/`, destination: `/${para}/`, permanent: true }));
  },
};
