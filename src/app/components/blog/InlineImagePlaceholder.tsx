import { ImageWithFallback } from '../figma/ImageWithFallback';

interface InlineImagePlaceholderProps {
  src: string;
  alt: string;
  caption: string;
}

export function InlineImagePlaceholder({ src, alt, caption }: InlineImagePlaceholderProps) {
  return (
    <div className="my-12 md:my-16">
      {/* Image Container - 16:9 Aspect Ratio */}
      <div className="relative w-full overflow-hidden rounded-lg shadow-md bg-gray-900" style={{ aspectRatio: '16 / 9' }}>
        <ImageWithFallback 
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      
      </div>
      
      {/* Caption */}
      <p className="mt-4 text-sm text-gray-600 italic text-center px-4">
        {caption}
      </p>
    </div>
  );
}
