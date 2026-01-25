import { Aperture } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/30">
            <Aperture className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">ImageFilter</h1>
            <p className="text-xs text-muted-foreground font-mono">Smoothing & Sharpening</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <span className="px-2 py-1 rounded bg-muted">Mean</span>
          <span className="px-2 py-1 rounded bg-muted">Gaussian</span>
          <span className="px-2 py-1 rounded bg-muted">Laplacian</span>
        </div>
      </div>
    </header>
  );
}
