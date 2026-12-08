"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

export interface PortfolioImage {
  id: string;
  url: string;
  desc: string;
  loc: string;
}

interface LightboxProps {
  data: PortfolioImage[];
  startIndex: number;
  onClose: () => void;
}

export default function Lightbox({ data, startIndex, onClose }: LightboxProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(startIndex);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  // Lock page scroll while the lightbox is open. Escape closes it and the
  // arrow keys change photo, wherever keyboard focus is on the page.
  useEffect(() => {
    document.body.classList.add("overflow-y-hidden");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      // Already handled by the carousel when focus is inside it.
      if (event.defaultPrevented) return;
      if (event.key === "ArrowLeft") api?.scrollPrev();
      if (event.key === "ArrowRight") api?.scrollNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("overflow-y-hidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [api, onClose]);

  // Only the current photo and its neighbours are loaded; the carousel
  // loops, so the first and last photos are neighbours too.
  const isNearSelected = (index: number) => {
    const distance = Math.abs(index - selected);
    return distance <= 1 || distance === data.length - 1;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#F3EEEA]/90 duration-200 animate-in fade-in"
    >
      <Carousel setApi={setApi} opts={{ startIndex, loop: true }}>
        <div className="w-[min(90vw,64rem)] duration-300 animate-in slide-in-from-top-14 2xl:w-[min(90vw,72rem)] 3xl:w-[min(90vw,100rem)] 4xl:w-[min(90vw,110rem)]">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={onClose}
              className="duration-200 hover:scale-125 hover:duration-200"
            >
              <svg className="h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <CarouselContent>
            {data.map((image, index) => (
              <CarouselItem
                key={image.id}
                className="flex flex-col items-center justify-center"
              >
                <div className="relative h-[75vh] w-full p-6 pt-0">
                  {isNearSelected(index) && (
                    <Image
                      src={image.url}
                      alt={image.desc || "Portfolio photo"}
                      fill
                      sizes="(max-width: 1535px) 64rem, (max-width: 1999px) 72rem, 110rem"
                      className="object-contain"
                      preload={index === startIndex}
                    />
                  )}
                </div>
                <div className="flex flex-col items-center justify-center text-wrap text-center">
                  <p className="text-sm">{image.desc}</p>
                  <p className="text-xs">{image.loc}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
    </div>
  );
}
