import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { btn } from '../components/ui';

export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid animate-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="text-center">
        <p className="font-mono text-sm text-faint">$ GET {typeof window !== 'undefined' ? window.location.pathname : ''}</p>
        <h1 className="mt-4 font-display text-[7rem] font-bold leading-none text-gradient md:text-[10rem]">404</h1>
        <p className="mt-4 text-xl font-semibold text-fg">This route isn’t deployed.</p>
        <p className="mt-2 text-muted">The page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className={`${btn.primary} mt-8`}>
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </main>
  );
}
