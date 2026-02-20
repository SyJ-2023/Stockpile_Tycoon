import type {Metadata} from 'next';
import { Inter, Orbitron } from 'next/font/google';
import './globals.css';
import './coin-sprite.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster";
import { SettingsProvider } from '@/contexts/settings-context';
import { LanguageProvider } from '@/contexts/language-context';


const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const orbitron = Orbitron({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--font-headline' });

export const metadata: Metadata = {
  title: 'Stockpile Tycoon',
  description: 'Click, Merge & Trade your way to a stock market empire!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased", inter.variable, orbitron.variable)}>
        <SettingsProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </SettingsProvider>
        <Toaster />
      </body>
    </html>
  );
}
