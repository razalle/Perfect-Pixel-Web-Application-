import { useRef } from 'react';
import { ImageCanvas, ImageCanvasRef } from './ImageCanvas';
import { FilterType } from '@/lib/imageFilters';
import { Download, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ComparisonViewProps {
  image: HTMLImageElement | null;
  filterType: FilterType;
  intensity: number;
  kernelSize: number;
}

export function ComparisonView({
  image,
  filterType,
  intensity,
  kernelSize,
}: ComparisonViewProps) {
  const filteredCanvasRef = useRef<ImageCanvasRef>(null);

  const handleDownload = () => {
    const dataUrl = filteredCanvasRef.current?.getDataUrl();
    if (!dataUrl) {
      toast.error('No image to download');
      return;
    }

    const link = document.createElement('a');
    link.download = `filtered-image-${filterType}.png`;
    link.href = dataUrl;
    link.click();
    toast.success('Image downloaded!');
  };

  if (!image) return null;

  return (
    <div className="space-y-4">
      {/* Header with download button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-mono uppercase tracking-wider">Grayscale</span>
          <ArrowRight className="w-4 h-4" />
          <span className="font-mono uppercase tracking-wider text-primary">
            {filterType === 'none' ? 'Original' : filterType}
          </span>
        </div>
        <Button
          onClick={handleDownload}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          Download
        </Button>
      </div>

      {/* Comparison Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Original Grayscale */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Original (Grayscale)</span>
          </div>
          <div className="relative p-4 rounded-xl bg-card border border-border overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--muted))_25%,transparent_25%,transparent_75%,hsl(var(--muted))_75%)] bg-[length:16px_16px] opacity-30" />
            <div className="relative flex items-center justify-center min-h-[200px]">
              <ImageCanvas
                image={image}
                filterType="none"
                intensity={0}
                kernelSize={3}
                showOriginal
              />
            </div>
          </div>
        </div>

        {/* Filtered */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              {filterType === 'none' ? 'No Filter Applied' : `${filterType.charAt(0).toUpperCase() + filterType.slice(1)} Filter`}
            </span>
          </div>
          <div className="relative p-4 rounded-xl bg-card border border-primary/30 overflow-hidden glow-primary">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--muted))_25%,transparent_25%,transparent_75%,hsl(var(--muted))_75%)] bg-[length:16px_16px] opacity-30" />
            <div className="relative flex items-center justify-center min-h-[200px]">
              <ImageCanvas
                ref={filteredCanvasRef}
                image={image}
                filterType={filterType}
                intensity={intensity}
                kernelSize={kernelSize}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Info */}
      {filterType !== 'none' && (
        <div className="flex items-center justify-center gap-6 py-3 px-4 rounded-lg bg-muted/30 border border-border">
          <div className="text-center">
            <span className="text-xs text-muted-foreground font-mono uppercase">Intensity</span>
            <p className="text-lg font-semibold text-primary">{Math.round(intensity * 100)}%</p>
          </div>
          {(filterType === 'mean' || filterType === 'gaussian') && (
            <div className="text-center">
              <span className="text-xs text-muted-foreground font-mono uppercase">Kernel</span>
              <p className="text-lg font-semibold text-primary">{kernelSize}×{kernelSize}</p>
            </div>
          )}
          <div className="text-center">
            <span className="text-xs text-muted-foreground font-mono uppercase">Type</span>
            <p className="text-lg font-semibold capitalize">
              {filterType === 'laplacian' ? (
                <span className="text-orange-400">Sharpen</span>
              ) : (
                <span className="text-blue-400">Blur</span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
