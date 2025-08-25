import './globals.css';
import Navbar from '@/components/ui/navbar';

export const metadata = { title: 'EventForge v2', description: 'Modern Event Management' };

export default function RootLayout({ children }){
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar/>
        <main className="container py-8">{children}</main>
        <footer className="border-t mt-10 py-8 text-center text-sm opacity-70">
          © {new Date().getFullYear()} EventForge
        </footer>
      </body>
    </html>
  );
}
