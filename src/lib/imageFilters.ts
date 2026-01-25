// Image processing utilities for filters

export type FilterType = 'none' | 'mean' | 'gaussian' | 'laplacian';

// Convert image to grayscale
export function toGrayscale(imageData: ImageData): ImageData {
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    data[i] = gray;     // R
    data[i + 1] = gray; // G
    data[i + 2] = gray; // B
    // Alpha stays the same
  }
  return imageData;
}

// Create a kernel for convolution
function createMeanKernel(size: number): number[][] {
  const kernel: number[][] = [];
  const value = 1 / (size * size);
  for (let i = 0; i < size; i++) {
    kernel[i] = [];
    for (let j = 0; j < size; j++) {
      kernel[i][j] = value;
    }
  }
  return kernel;
}

// Gaussian kernel
function createGaussianKernel(size: number, sigma: number): number[][] {
  const kernel: number[][] = [];
  const center = Math.floor(size / 2);
  let sum = 0;

  for (let i = 0; i < size; i++) {
    kernel[i] = [];
    for (let j = 0; j < size; j++) {
      const x = i - center;
      const y = j - center;
      const value = Math.exp(-(x * x + y * y) / (2 * sigma * sigma));
      kernel[i][j] = value;
      sum += value;
    }
  }

  // Normalize
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      kernel[i][j] /= sum;
    }
  }

  return kernel;
}

// Laplacian kernel for edge detection
function createLaplacianKernel(): number[][] {
  return [
    [0, -1, 0],
    [-1, 4, -1],
    [0, -1, 0]
  ];
}

// Apply convolution
function applyConvolution(
  imageData: ImageData,
  kernel: number[][],
  intensity: number = 1
): ImageData {
  const width = imageData.width;
  const height = imageData.height;
  const src = new Uint8ClampedArray(imageData.data);
  const dst = imageData.data;
  const kSize = kernel.length;
  const kCenter = Math.floor(kSize / 2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;

      for (let ky = 0; ky < kSize; ky++) {
        for (let kx = 0; kx < kSize; kx++) {
          const px = x + kx - kCenter;
          const py = y + ky - kCenter;

          if (px >= 0 && px < width && py >= 0 && py < height) {
            const idx = (py * width + px) * 4;
            sum += src[idx] * kernel[ky][kx];
          }
        }
      }

      const idx = (y * width + x) * 4;
      const original = src[idx];
      const filtered = Math.max(0, Math.min(255, sum));
      const result = original + (filtered - original) * intensity;
      
      dst[idx] = result;
      dst[idx + 1] = result;
      dst[idx + 2] = result;
    }
  }

  return imageData;
}

// Apply sharpening using Laplacian
function applySharpen(
  imageData: ImageData,
  intensity: number = 1
): ImageData {
  const width = imageData.width;
  const height = imageData.height;
  const src = new Uint8ClampedArray(imageData.data);
  const dst = imageData.data;
  const kernel = createLaplacianKernel();
  const kSize = 3;
  const kCenter = 1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;

      for (let ky = 0; ky < kSize; ky++) {
        for (let kx = 0; kx < kSize; kx++) {
          const px = x + kx - kCenter;
          const py = y + ky - kCenter;

          if (px >= 0 && px < width && py >= 0 && py < height) {
            const idx = (py * width + px) * 4;
            sum += src[idx] * kernel[ky][kx];
          }
        }
      }

      const idx = (y * width + x) * 4;
      const original = src[idx];
      // Add edges back to original for sharpening
      const result = Math.max(0, Math.min(255, original + sum * intensity));
      
      dst[idx] = result;
      dst[idx + 1] = result;
      dst[idx + 2] = result;
    }
  }

  return imageData;
}

// Main filter application function
export function applyFilter(
  imageData: ImageData,
  filterType: FilterType,
  intensity: number = 0.5,
  kernelSize: number = 3
): ImageData {
  // Clone the image data
  const clonedData = new ImageData(
    new Uint8ClampedArray(imageData.data),
    imageData.width,
    imageData.height
  );

  switch (filterType) {
    case 'mean': {
      const size = Math.max(3, Math.min(11, kernelSize));
      const kernel = createMeanKernel(size);
      return applyConvolution(clonedData, kernel, intensity);
    }
    case 'gaussian': {
      const size = Math.max(3, Math.min(11, kernelSize));
      const sigma = size / 3;
      const kernel = createGaussianKernel(size, sigma);
      return applyConvolution(clonedData, kernel, intensity);
    }
    case 'laplacian': {
      return applySharpen(clonedData, intensity);
    }
    default:
      return clonedData;
  }
}

// Get filter description
export function getFilterDescription(filterType: FilterType): string {
  switch (filterType) {
    case 'mean':
      return 'Box blur that averages neighboring pixels for smoothing';
    case 'gaussian':
      return 'Weighted blur with bell-curve distribution for natural smoothing';
    case 'laplacian':
      return 'Edge enhancement filter that sharpens details';
    default:
      return 'Original grayscale image';
  }
}
