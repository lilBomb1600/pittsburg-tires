"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function SmartImage({
  src,
  alt,
  ready,
  sizes,
  priority,
  className,
}: {
  src: string;
  alt: string;
  ready: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!ready) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-asphalt-light to-asphalt-lighter">
        <ImageIcon className="h-8 w-8 text-steel-dark" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "100vw"}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
