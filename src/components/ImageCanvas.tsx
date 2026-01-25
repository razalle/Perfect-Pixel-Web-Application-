import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { toGrayscale, applyFilter, FilterType } from '@/lib/imageFilters';

interface ImageCanvasProps {
  image: HTMLImageElement | null;
  filterType: FilterType;
  intensity: number;
  kernelSize: number;
  showOriginal?: boolean;
}

export interface ImageCanvasRef {
  getDataUrl: () => string | null;
}

export const ImageCanvas = forwardRef<ImageCanvasRef, ImageCanvasProps>(
  ({ image, filterType, intensity, kernelSize, showOriginal = false }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => ({
      getDataUrl: () => {
        return canvasRef.current?.toDataURL('image/png') || null;
      },
    }));

    useEffect(() => {
      if (!image || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size to match image
      const maxSize = 600;
      let width = image.width;
      let height = image.height;

      if (width > maxSize || height > maxSize) {
        const ratio = Math.min(maxSize / width, maxSize / height);
        width *= ratio;
        height *= ratio;
      }

      canvas.width = width;
      canvas.height = height;

      // Draw image
      ctx.drawImage(image, 0, 0, width, height);

      // Get image data and convert to grayscale
      let imageData = ctx.getImageData(0, 0, width, height);
      imageData = toGrayscale(imageData);

      // Apply filter if not showing original
      if (!showOriginal && filterType !== 'none') {
        imageData = applyFilter(imageData, filterType, intensity, kernelSize);
      }

      // Put the processed image back
      ctx.putImageData(imageData, 0, 0);
    }, [image, filterType, intensity, kernelSize, showOriginal]);

    if (!image) return null;

    return (
      <canvas
        ref={canvasRef}
        className="max-w-full h-auto rounded-lg"
      />
    );
  }
);

ImageCanvas.displayName = 'ImageCanvas';
