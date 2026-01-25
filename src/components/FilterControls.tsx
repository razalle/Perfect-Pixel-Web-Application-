import { FilterType, getFilterDescription } from '@/lib/imageFilters';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Blend, Sparkles, Layers, Circle } from 'lucide-react';

interface FilterControlsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  intensity: number;
  onIntensityChange: (value: number) => void;
  kernelSize: number;
  onKernelSizeChange: (value: number) => void;
}

const filters: { type: FilterType; label: string; icon: React.ReactNode; category: 'blur' | 'sharpen' | 'none' }[] = [
  { type: 'none', label: 'Original', icon: <Circle className="w-4 h-4" />, category: 'none' },
  { type: 'mean', label: 'Mean', icon: <Layers className="w-4 h-4" />, category: 'blur' },
  { type: 'gaussian', label: 'Gaussian', icon: <Blend className="w-4 h-4" />, category: 'blur' },
  { type: 'laplacian', label: 'Laplacian', icon: <Sparkles className="w-4 h-4" />, category: 'sharpen' },
];

export function FilterControls({
  activeFilter,
  onFilterChange,
  intensity,
  onIntensityChange,
  kernelSize,
  onKernelSizeChange,
}: FilterControlsProps) {
  return (
    <div className="space-y-6">
      {/* Filter Type Selection */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3 font-mono uppercase tracking-wider">
          Filter Type
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {filters.map(({ type, label, icon, category }) => (
            <button
              key={type}
              onClick={() => onFilterChange(type)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200 text-sm font-medium",
                activeFilter === type
                  ? "bg-primary text-primary-foreground border-primary glow-primary"
                  : "bg-card border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              {icon}
              <span>{label}</span>
              {category !== 'none' && (
                <span className={cn(
                  "ml-auto text-[10px] font-mono uppercase px-1.5 py-0.5 rounded",
                  activeFilter === type
                    ? "bg-primary-foreground/20"
                    : category === 'blur' 
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-orange-500/20 text-orange-400"
                )}>
                  {category}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Description */}
      <div className="p-3 rounded-lg bg-muted/30 border border-border">
        <p className="text-sm text-muted-foreground">
          {getFilterDescription(activeFilter)}
        </p>
      </div>

      {/* Intensity Slider */}
      {activeFilter !== 'none' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground font-mono uppercase tracking-wider">
              Intensity
            </h3>
            <span className="text-sm font-mono text-primary">
              {Math.round(intensity * 100)}%
            </span>
          </div>
          <Slider
            value={[intensity]}
            onValueChange={([value]) => onIntensityChange(value)}
            min={0}
            max={1}
            step={0.01}
            className="w-full"
          />
        </div>
      )}

      {/* Kernel Size (only for blur filters) */}
      {(activeFilter === 'mean' || activeFilter === 'gaussian') && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground font-mono uppercase tracking-wider">
              Kernel Size
            </h3>
            <span className="text-sm font-mono text-primary">
              {kernelSize}×{kernelSize}
            </span>
          </div>
          <Slider
            value={[kernelSize]}
            onValueChange={([value]) => onKernelSizeChange(value)}
            min={3}
            max={11}
            step={2}
            className="w-full"
          />
        </div>
      )}
    </div>
  );
}
