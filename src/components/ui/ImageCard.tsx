import NextImage, { ImageProps as NextImageProps } from 'next/image';
import { cn } from '@/utils/cn';

interface ImageProps extends Omit<NextImageProps, 'alt'> {
    alt: string; // Making alt required for accessibility
    aspectRatio?: string | number;
    borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
    objectFit?: 'cover' | 'contain' | 'fill';
    inlineSize?: 'fill' | 'auto';
    showBorder?: boolean;
}

export const ImageCard = ({
    src,
    alt,
    aspectRatio = '1/1',
    borderRadius = 'md',
    objectFit = 'cover',
    inlineSize = 'fill',
    showBorder = false,
    className,
    ...props
}: ImageProps) => {

    const radii = {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
    };

    // Logic for inlineSize: 'fill' makes it 100% wide, 'auto' lets it find its own width
    const sizeClass = inlineSize === 'fill' ? 'w-full' : 'w-auto';

    return (
        <div
            className={cn(
                'relative overflow-hidden',
                sizeClass,
                radii[borderRadius],
                showBorder && 'border border-ui-border',
                className
            )}
            style={{
                // This forces the div to hold the ratio before the image loads
                aspectRatio: typeof aspectRatio === 'number' ? `${aspectRatio}/1` : aspectRatio,
            }}
        >
            <NextImage
                src={src}
                alt={alt}
                fill // We use fill so the image stretches to the aspectRatio container
                className={cn(
                    'transition-opacity duration-300',
                    objectFit === 'cover' && 'object-cover',
                    objectFit === 'contain' && 'object-contain',
                    objectFit === 'fill' && 'object-fill'
                )}
                {...props}
            />
        </div>
    );
};