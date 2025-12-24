
// GalleryModal.tsx
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryModalProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
}

export const GalleryModal = ({
  images,
  isOpen,
  onClose,
  currentIndex,
}: GalleryModalProps) => {
  const [activeIndex, setActiveIndex] = useState(currentIndex);
  const [headerElement, setHeaderElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setActiveIndex(currentIndex);
  }, [currentIndex]);

  useEffect(() => {
    const mainContent = document.getElementById('main');
    if (isOpen && mainContent) mainContent.style.display = 'none';
    else if (mainContent) mainContent.style.display = '';

    return () => {
      if (mainContent) mainContent.style.display = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const header = document.getElementById('main-header');
    const body = document.body;

    if (isOpen) {
      if (header) {
        setHeaderElement(header);
        header.remove();
      }
      body.style.overflow = 'hidden';
    } else {
      if (headerElement) {
        document.body.prepend(headerElement);
        setHeaderElement(null);
      }
      body.style.overflow = '';
    }

    return () => {
      if (headerElement) {
        document.body.prepend(headerElement);
        setHeaderElement(null);
      }
      body.style.overflow = '';
    };
  }, [isOpen, headerElement]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prevImage();
      else if (e.key === 'ArrowRight') nextImage();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen || images.length === 0) return null;

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[99999] bg-black backdrop-blur-lg flex items-center justify-center overflow-hidden"
      onClick={handleBackdropClick}
    >
      <button
        onClick={onClose}
        className="fixed top-20 right-4 sm:top-20 sm:right-6 bg-white hover:bg-gray-100 text-black h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 z-[999999]"
        aria-label="Close gallery"
      >
        <X className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
      </button>

      <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-8">
        <div className="relative w-full h-full flex items-center justify-center max-w-7xl">
          <div className="w-full h-full flex items-center justify-center bg-black rounded-lg shadow-2xl max-h-[85vh] sm:max-h-[90vh]" style={{ maxWidth: '95vw' }}>
            <img
              src={images[activeIndex]}
              alt={`Gallery image ${activeIndex + 1}`}
              className="z-[99999] object-contain max-h-full max-w-full rounded-lg"
            />
          </div>

          {images.length > 1 && (
            <>
              <button
                className="z-[999999] absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-200 bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 sm:p-5 rounded-full transition-all shadow-2xl border-2 border-white/40 hover:border-white/60"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
              </button>

              <button
                className="z-[999999] absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-200 bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 sm:p-5 rounded-full transition-all shadow-2xl border-2 border-white/40 hover:border-white/60"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Bottom Thumbnails */}
        {images.length > 1 && (
          <div className="lg:hidden absolute bottom-4 left-1/2 -translate-x-1/2 w-full px-4 flex flex-col items-center z-[999999]">
            <div className="bg-black/60 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-medium shadow-lg border border-white/20 mb-2">
              {activeIndex + 1} / {images.length}
            </div>
            <div className="bg-black/40 backdrop-blur-md rounded-xl p-2 max-w-[90vw] overflow-x-auto scrollbar-hide w-full">
              <div className="flex gap-2 w-max">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent modal from closing
                      setActiveIndex(index);
                    }}
                    className={`w-10 h-10 object-cover rounded-md cursor-pointer transition-all flex-shrink-0 border ${
                      index === activeIndex
                        ? 'border-white scale-110'
                        : 'border-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
