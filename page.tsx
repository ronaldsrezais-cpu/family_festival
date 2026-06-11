import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Home & Heart European Festival in Riga',
  description: 'A European family festival celebrating movement, togetherness and shared experiences in Uzvaras Park, Riga.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
