"use client";

import { useState } from "react";
import { Images } from "lucide-react";
import ImageLightbox from "./ImageLightbox";

export default function ScreenshotsButton({ images, alt }: { images: string[]; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${alt} screenshots`}
        title="Screenshots"
        className="text-text-muted transition-colors duration-[var(--duration-fast)] hover:text-accent"
      >
        <Images className="h-4 w-4" strokeWidth={1.75} />
      </button>
      <ImageLightbox images={images} alt={alt} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
