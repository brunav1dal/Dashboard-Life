import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Life Dashboard',
  description: 'Seu espaço para transformar planos em progresso.',
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
