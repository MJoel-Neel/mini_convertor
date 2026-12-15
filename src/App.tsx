import { Link, BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { useEffect } from 'react';
import UnitConvertorInterface from './components/unitConvertorInteface';

function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page introuvable — Mini Convertor';
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, follow';
    document.head.appendChild(robots);
    return () => { document.title = previousTitle; robots.remove(); };
  }, []);
  return <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
    <p className="text-6xl font-bold text-primary">404</p>
    <h1 className="text-2xl font-semibold">Page introuvable</h1>
    <p className="max-w-md text-muted-foreground">Cette page n’existe pas ou a été déplacée.</p>
    <Link to="/" className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90">Retour au convertisseur</Link>
  </main>;
}

export default function App() {
  return <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="mini-unit-convertor-theme">
    <BrowserRouter><Routes><Route path="/" element={<UnitConvertorInterface />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>
  </ThemeProvider>;
}
