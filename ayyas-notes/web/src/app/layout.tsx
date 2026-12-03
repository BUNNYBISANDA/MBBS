import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = { title: "Ayya's Finals Notes", description: 'Searchable MBBS finals notes, mind maps and past papers.' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: [{ media: '(prefers-color-scheme: light)', color: '#F5F6F2' }, { media: '(prefers-color-scheme: dark)', color: '#0F1512' }] };

// Applies the saved theme before first paint so there is no light/dark flash.
const themeInit = `try{var t=localStorage.getItem('ayya-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
