"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { resolveProductImage } from "@/lib/image-fallback"
import { cn } from "@/lib/utils"

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const safeImages =
    images && images.length > 0
      ? images.map((img) => resolveProductImage(name, undefined, img))
      : [resolveProductImage(name)]
  const fallback = resolveProductImage(name)
  const [currentImage, setCurrentImage] = useState(0)
  const [failedIdx, setFailedIdx] = useState<Record<number, boolean>>({})

  const handlePrevious = () => {
    setCurrentImage((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentImage((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1))
  }

  const handleThumbnailClick = (index: number) => {
    setCurrentImage(index)
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
        <Image
          src={failedIdx[currentImage] ? fallback : safeImages[currentImage] || fallback}
          alt={name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          onError={() => setFailedIdx((prev) => ({ ...prev, [currentImage]: true }))}
          className="object-cover"
          priority
        />
        {safeImages.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-background/80 text-foreground"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous image</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-background/80 text-foreground"
              onClick={handleNext}
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next image</span>
            </Button>
          </>
        )}
      </div>
      {safeImages.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto pb-1">
          {safeImages.map((image, index) => (
            <button
              key={index}
              className={cn(
                "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border",
                currentImage === index && "ring-2 ring-primary ring-offset-2",
              )}
              onClick={() => handleThumbnailClick(index)}
            >
              <Image
                src={failedIdx[index] ? fallback : image || fallback}
                alt={`${name} - View ${index + 1}`}
                fill
                sizes="64px"
                onError={() => setFailedIdx((prev) => ({ ...prev, [index]: true }))}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
