export const metadata = { title: "Sapanhos Tech" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, background: "#0a0a0b", color: "#fff", fontFamily: "Arial, sans-serif" }}>{children}</body>
    </html>
  );
}
