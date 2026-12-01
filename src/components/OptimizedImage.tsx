import { forwardRef, useEffect, useState } from 'react'

type OptimizedImageProps = {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  priority?: boolean
  sizes?: string
}

const FALLBACK =
  'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=70&fm=webp'

export const OptimizedImage = forwardRef<HTMLImageElement, OptimizedImageProps>(
  function OptimizedImage(
    { src, alt, className, width, height, priority = false, sizes },
    ref,
  ) {
    const [current, setCurrent] = useState(src)

    useEffect(() => {
      setCurrent(src)
    }, [src])

    return (
      <img
        ref={ref}
        src={current}
        alt={alt}
        className={className}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => {
          if (current !== FALLBACK) setCurrent(FALLBACK)
        }}
      />
    )
  },
)
