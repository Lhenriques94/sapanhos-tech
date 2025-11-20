import "./globals.css";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "Sapanhos Tech",
  description:
    "Você sonha. A gente entrega. Infraestrutura de TI, IA, Aplicativos, 3D e soluções sob medida.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <body
        className={`${dmSans.variable} ${cormorant.variable} bg-sap-bg text-sap-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
