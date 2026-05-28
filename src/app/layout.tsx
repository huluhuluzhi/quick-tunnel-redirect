import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '正在跳转中...',
  description: 'Redirects to the current Quick Tunnel address.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
