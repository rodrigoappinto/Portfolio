"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import PhotoPreview from "./PhotoPreview";
import type { PortfolioImage } from "./Lightbox";

// The lightbox (carousel library and icons) is only downloaded when a
// visitor opens a photo.
const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

interface PortfolioProps {
  data: PortfolioImage[];
}

// Thumbnails are added to the page in batches as the visitor scrolls.
const BATCH_SIZE = 12;

// Tailwind's lg breakpoint: the desktop lightbox is used from here up.
const DESKTOP_QUERY = "(min-width: 1024px)";

export default function Portfolio({ data }: PortfolioProps) {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [revealed, setRevealed] = useState(-1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const hasMore = visibleCount < data.length;

  // Lazy loading: when the end of the grid comes near the viewport,
  // render the next batch of thumbnails.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((count) => Math.min(count + BATCH_SIZE, data.length));
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, data.length, visibleCount]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handleImageClick = (index: number) => {
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      setLightboxIndex(index);
    } else {
      setRevealed((current) => (current === index ? -1 : index));
    }
  };

  return (
    <div className="my-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {data.slice(0, visibleCount).map((image, i) => (
          <button
            key={image.id}
            type="button"
            className="cursor-pointer"
            aria-label={image.desc ? `Open photo: ${image.desc}` : "Open photo"}
            onClick={() => handleImageClick(i)}
          >
            <PhotoPreview
              url={image.url}
              desc={image.desc}
              loc={image.loc}
              preload={i === 0}
              revealed={revealed === i}
            />
          </button>
        ))}
      </div>
      {hasMore && <div ref={sentinelRef} aria-hidden="true" className="h-px" />}

      {lightboxIndex !== null && (
        <Lightbox
          data={data}
          startIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}
