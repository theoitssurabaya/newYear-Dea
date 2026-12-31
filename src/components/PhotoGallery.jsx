"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FadeUp from "./FadeUp";

export default function PhotoGallery({ photos, columns = "auto" }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") setSelectedIdx((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setSelectedIdx((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIdx, photos.length]);

  const activePhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <>
      <div className={`gallery-grid${columns === "two" ? " two-col" : ""}`}>
        {photos.map((photo, idx) => (
          <FadeUp key={photo.src} delay={(idx % 4) * 0.06}>
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              glareEnable
              glareMaxOpacity={0.18}
              glareColor="#ffffff"
              glareBorderRadius="20px"
              scale={1.02}
              style={{ height: "100%" }}
            >
              <div
                role="button"
                tabIndex={0}
                className="polaroid-card"
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
              >
                <span className="polaroid-tape" aria-hidden="true" />
                <div className="polaroid-frame">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="polaroid-img"
                  />
                </div>
                {photo.label && (
                  <span className="polaroid-label">{photo.label}</span>
                )}
              </div>
            </Tilt>
          </FadeUp>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                aria-label="Tutup foto"
                onClick={() => setSelectedIdx(null)}
              >
                <X size={20} />
              </button>

              <div className="lightbox-img-box">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 820px) 92vw, 760px"
                  style={{ objectFit: "contain" }}
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-nav-btn prev"
                      aria-label="Foto sebelumnya"
                      onClick={() =>
                        setSelectedIdx((selectedIdx - 1 + photos.length) % photos.length)
                      }
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      className="lightbox-nav-btn next"
                      aria-label="Foto berikutnya"
                      onClick={() => setSelectedIdx((selectedIdx + 1) % photos.length)}
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              <div className="lightbox-meta">
                {activePhoto.label && (
                  <p className="lightbox-caption">{activePhoto.label}</p>
                )}
                <span className="lightbox-count">
                  Foto {selectedIdx + 1} dari {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
