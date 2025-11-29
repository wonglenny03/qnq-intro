import './globals.css';
import { LanguageProvider } from '../components/LanguageProvider';

export const metadata = {
  title: 'QNQ O2C Automation',
  description: 'QNQ O2C automation and e-invoicing platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}



