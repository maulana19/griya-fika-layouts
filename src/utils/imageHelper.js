/**
 * Compresses an uploaded image file to a lightweight Data URL (WebP/JPEG)
 * so it can be stored safely in browser localStorage.
 */
export function compressImageFile(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }

    // For SVG or tiny images under 80KB, read directly
    if (file.type === 'image/svg+xml' || file.size < 80 * 1024) {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Prefer WebP if supported, otherwise JPEG
        let dataUrl = canvas.toDataURL('image/webp', quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Available built-in image assets in public/images/ for quick selection in Admin.
 */
export const builtinAssetOptions = [
  { label: 'Messina Bench', src: '/images/Untitled-design-38.webp' },
  { label: 'Picadilly Bench - 001', src: '/images/Untitled-design-33.webp' },
  { label: 'Recta Ext Table', src: '/images/Untitled-design-28.webp' },
  { label: 'Recta Table', src: '/images/Untitled-design-20.webp' },
  { label: 'Dining Table Solid Teak', src: '/images/Untitled-design-18.webp' },
  { label: 'Garden Chair', src: '/images/Untitled-design-14.webp' },
  { label: 'Collection Dining', src: '/images/cards1.webp' },
  { label: 'Collection Poolside', src: '/images/cards2.webp' },
  { label: 'Collection Outdoor', src: '/images/cards3.webp' },
  { label: 'Teak Wood Craftsmanship', src: '/images/Wood-Furniture-Image-scaled-e1756189062958.webp' },
  { label: 'Teak Care Guide', src: '/images/pexels-heyho-6908354-scaled-e1756189104513.webp' },
  { label: 'Artisan Workshop 1', src: '/images/pexels-ono-kosuki-5974389-scaled-e1756189334484.webp' },
  { label: 'Artisan Workshop 2', src: '/images/pexels-ono-kosuki-5974038-scaled-e1756189423184.webp' },
  { label: 'Teak Grain Detail', src: '/images/pexels-cup-of-couple-8473915-scaled-e1756189531490.webp' },
  { label: 'Calm Natural Interior', src: '/images/img.webp' },
  { label: 'Gallery Pavilion', src: '/images/Rectangle-10.webp' },
  { label: 'Gallery Sun Lounger', src: '/images/Rectangle-11.webp' },
  { label: 'Gallery Patio', src: '/images/Rectangle-12.webp' },
  { label: 'Gallery Solid Table', src: '/images/Rectangle-13.webp' },
  { label: 'Gallery Villa Terrace', src: '/images/Rectangle-14.webp' },
  { label: 'Gallery Garden Bench', src: '/images/Rectangle-15.webp' },
  { label: 'Gallery Balcony Lounge', src: '/images/Rectangle-16.webp' },
  { label: 'Gallery Poolside', src: '/images/Rectangle-17.webp' },
  { label: 'Gallery Joinery', src: '/images/Rectangle-19.webp' },
  { label: 'Gallery Courtyard', src: '/images/Rectangle-20.webp' },
];
