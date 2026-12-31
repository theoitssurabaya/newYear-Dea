"use client";
import Image from "next/image";
import { DEA_GALLERY_PHOTOS } from "@/data/memories";

const SHUFFLED_INDICES = [
  13, 2, 18, 6, 0, 15, 9, 4, 19, 7, 11, 1, 16, 5, 14, 3, 17, 8, 12, 10,
];

const SHUFFLED_PHOTOS = SHUFFLED_INDICES.map((i) => DEA_GALLERY_PHOTOS[i]).filter(Boolean);

export default function DeaMarquee() {
  const track = [...SHUFFLED_PHOTOS, ...SHUFFLED_PHOTOS];

  return (
    <section className="marquee-section" aria-label="Galeri foto cantik Dea">
      <p className="marquee-title font-handwriting">cantikku yang paling lucu 💗</p>
      <div className="marquee-window">
        <div className="marquee-track">
          {track.map((photo, idx) => (
            <div key={`${photo.src}-${idx}`} className="marquee-polaroid">
              <span className="marquee-tape" aria-hidden="true" />
              <div className="marquee-img-wrap">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="220px"
                  className="marquee-img"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
