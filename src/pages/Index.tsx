import { useState } from 'react';
import { Header } from '@/components/Header';
import { ImageUploader } from '@/components/ImageUploader';
import { FilterControls } from '@/components/FilterControls';
import { ComparisonView } from '@/components/ComparisonView';
import { FilterType } from '@/lib/imageFilters';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [intensity, setIntensity] = useState(0.5);
  const [kernelSize, setKernelSize] = useState(5);

  const handleReset = () => {
    setImage(null);
    setActiveFilter('none');
    setIntensity(0.5);
    setKernelSize(5);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container py-8 px-4">
        {!image ? (
          <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-3">
                <span className="text-gradient">Image Processing</span> Studio
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Apply mean, Gaussian, and Laplacian filters to your images. 
                Compare smoothing vs edge enhancement in real-time.
              </p>
            </div>
            <ImageUploader onImageLoad={setImage} />
            
            {/* Feature highlights */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="p-4 rounded-lg bg-card border border-border text-center">
                <div className="text-2xl mb-2">📦</div>
                <h3 className="font-medium text-sm">Mean Filter</h3>
                <p className="text-xs text-muted-foreground mt-1">Box blur averaging</p>
              </div>
              <div className="p-4 rounded-lg bg-card border border-border text-center">
                <div className="text-2xl mb-2">🌫️</div>
                <h3 className="font-medium text-sm">Gaussian Filter</h3>
                <p className="text-xs text-muted-foreground mt-1">Weighted smoothing</p>
              </div>
              <div className="p-4 rounded-lg bg-card border border-border text-center">
                <div className="text-2xl mb-2">✨</div>
                <h3 className="font-medium text-sm">Laplacian Filter</h3>
                <p className="text-xs text-muted-foreground mt-1">Edge enhancement</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Filter Comparison</h2>
              <Button
                onClick={handleReset}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                New Image
              </Button>
            </div>
            
            <div className="grid lg:grid-cols-[300px_1fr] gap-6">
              {/* Controls Panel */}
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-card border border-border card-gradient">
                  <h3 className="text-lg font-semibold mb-4">Filters</h3>
                  <FilterControls
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                    intensity={intensity}
                    onIntensityChange={setIntensity}
                    kernelSize={kernelSize}
                    onKernelSizeChange={setKernelSize}
                  />
                </div>
                
                {/* Quick Info */}
                <div className="p-4 rounded-lg bg-muted/30 border border-border text-sm">
                  <h4 className="font-medium mb-2 text-muted-foreground">How it works</h4>
                  <ul className="space-y-1 text-muted-foreground text-xs">
                    <li>• <strong>Blur filters</strong> average pixels for smoothing</li>
                    <li>• <strong>Sharpen filters</strong> enhance edges & details</li>
                    <li>• <strong>Kernel size</strong> affects blur radius</li>
                    <li>• <strong>Intensity</strong> blends with original</li>
                  </ul>
                </div>
              </div>
              
              {/* Comparison View */}
              <div className="p-5 rounded-xl bg-card border border-border">
                <ComparisonView
                  image={image}
                  filterType={activeFilter}
                  intensity={intensity}
                  kernelSize={kernelSize}
                />
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border py-4">
        <div className="container px-4 text-center text-xs text-muted-foreground font-mono">
          Image Smoothing & Sharpening • Mean • Gaussian • Laplacian Filters
        </div>
      </footer>
    </div>
  );
};

export default Index;
