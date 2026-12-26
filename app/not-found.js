export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 20, padding: 24, textAlign: "center" }}>
      <h1 style={{ margin: 0 }}>Página não encontrada</h1>
      <a href="/" style={{ background: "#d40000", color: "#fff", padding: "14px 24px", borderRadius: 10, textDecoration: "none", fontWeight: 700 }}>
        Voltar ao início
      </a>
    </main>
  );
}
