"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { SmartImage } from "@/components/ui/SmartImage";
import { galleryImages } from "@/data/gallery";

export function MasonryGallery() {
  const [index, setIndex] = useState(-1);
  const readyImages = galleryImages.filter((g) => g.ready);

  return (
    <>
      <div className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
        {galleryImages.map((img) => {
          const readyIndex = readyImages.findIndex((g) => g.id === img.id);
          return (
            <button
              key={img.id}
              onClick={() => img.ready && setIndex(readyIndex)}
              disabled={!img.ready}
              className={`group relative block aspect-square w-full bg-asphalt ${img.ready ? "cursor-zoom-in" : "cursor-default"}`}
            >
              <SmartImage
                src={img.src}
                alt={img.alt}
                ready={img.ready}
                sizes="(min-width: 1024px) 340px, 45vw"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          );
        })}
      </div>

      <Lightbox open={index >= 0} close={() => setIndex(-1)} index={index} slides={readyImages.map((g) => ({ src: g.src, alt: g.alt }))} />
    </>
  );
}
