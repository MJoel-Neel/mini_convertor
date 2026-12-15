import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from 'next-themes';
import ico from '@/assets/icon.svg';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const activeTheme = theme === 'light' ? 'light' : 'dark';
  return <div className="flex items-center justify-between gap-3 px-5 py-4 shadow-sm sm:px-10 lg:px-20">
    <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-primary" aria-label="Mini Convertor, accueil">
      <img src={ico} className="size-7" alt="" />
      <span>Mini Convertor</span>
    </Link>
    <button type="button" onClick={() => setTheme(activeTheme === 'dark' ? 'light' : 'dark')} className="rounded-md p-2 transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" aria-label={`Activer le thème ${activeTheme === 'dark' ? 'clair' : 'sombre'}`} title={`Thème ${activeTheme === 'dark' ? 'clair' : 'sombre'}`}>
      {activeTheme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  </div>;
}
