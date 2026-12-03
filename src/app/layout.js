import "./globals.css";

export const metadata = {
  title: "Ronaldo Amorim | Currículo",
  description:
    "Conheça a trajetória, experiência e competências de Ronaldo Amorim, Software Engineer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
