"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail, MailOpen, Play, X } from "lucide-react";

const BURST_HEARTS = [
  { symbol: "💗", x: -72, y: -64, rotate: -18 },
  { symbol: "💙", x: -34, y: -88, rotate: 12 },
  { symbol: "✨", x: 0, y: -96, rotate: 0 },
  { symbol: "💕", x: 36, y: -84, rotate: -14 },
  { symbol: "🌸", x: 74, y: -60, rotate: 20 },
];

export default function LoveLetterEnvelope() {
  const [opened, setOpened] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    window.dispatchEvent(new CustomEvent("dea-video-state", { detail: { open: true } }));
    const onKey = (e) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.dispatchEvent(new CustomEvent("dea-video-state", { detail: { open: false } }));
    };
  }, [videoOpen]);

  return (
    <section className="envelope-section" aria-label="Surat Tahun Baru untuk Dea">
      <div
        role="button"
        tabIndex={0}
        className="envelope-card"
        onClick={() => setOpened((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpened((prev) => !prev);
          }
        }}
      >
        <div className="envelope-seal-wrap">
          <AnimatePresence>
            {opened &&
              BURST_HEARTS.map((item, idx) => (
                <motion.span
                  key={idx}
                  className="envelope-burst"
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: 0,
                    x: item.x,
                    y: item.y,
                    scale: 1.2,
                    rotate: item.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: "easeOut", delay: idx * 0.04 }}
                  aria-hidden="true"
                >
                  {item.symbol}
                </motion.span>
              ))}
          </AnimatePresence>

          <motion.div
            className="envelope-seal"
            animate={
              opened
                ? { scale: [1, 1.18, 1.04], rotate: [0, -10, 10, 0] }
                : { scale: [1, 1.06, 1], rotate: 0 }
            }
            transition={
              opened
                ? { duration: 0.45, ease: "easeOut" }
                : {
                    scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 0.25 },
                  }
            }
          >
            {opened ? <MailOpen size={30} /> : <Mail size={30} />}
          </motion.div>
        </div>

        <h2 style={{ fontSize: "clamp(1.45rem, 3.2vw, 2rem)" }}>
          Surat Kicik buat Sayangku Dea 💌
        </h2>

        <AnimatePresence initial={false}>
          {opened && (
            <motion.div
              className="letter-paper"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="letter-title">Untuk Dea, sayangku</h3>

              <p>
                Hai sayangku, nggak kerasa banget ya kita udah nyampe di akhir taun 2026.
                Kalau diinget-inget, sepanjang setaun ini banyak banget cerita kita yang
                lucu, seru, sampai kadang ada yang bikin kita sedih juga. Tapi aku berterima kasih
                sama kam, karena di tengah semua itu kam tetep milih bertahan dan
                tetep milih aku. Makasih udah sabar ngadepin aku, makasih udah mau dengerin
                cerita-cerita nggak jelasku, dan makasih udah selalu ada buat aku waktu aku
                lagi butuh ditemenin. Rasanya beda banget jalanin taun ini karena ada kam.
              </p>

              <p>
                Aku juga sering banget mikir, kok bisa ya aku dapet orang sebaik kam. Kam
                tuh beneran hebat banget di mataku. Pinter iya, keren iya, kuat banget
                kalau lagi ngadepin hal-hal yang bikin capek. Kadang aku liat kam
                ngelakuin banyak hal sekaligus tapi tetep bisa keliatan tenang dan nggak
                gampang nyerah, dari situ aku selalu bangga banget sama ndu.
              </p>

              <p>
                Belum lagi sifat kam yang baik banget, perhatian, peduli sama orang-orang
                di sekitar kam, dan selalu bikin suasana jadi adem kalau aku lagi bareng
                kam. Udah pinter, hebat, keren, eh masih ditambah cantik banget dan lucu
                lagi hehe. Tiap kali liat foto kam atau ketemu langsung sama ndu, aku tetep
                aja suka senyum sendiri, kayak nggak pernah bosen gitu liatin kam.
              </p>

              <p>
                Aku juga mau minta maaf yaa sayangku, kalau selama ini aku sering jadi cowo
                bingung, kadang malah bikin kam marah dan sedih, sampai nyuekin kam juga. Jujur aku nggak pernah ada niat bikin kam ngerasa kayak
                gitu, dan aku mau belajar terus buat lebih peka dan lebih baik lagi buat
                kam.
              </p>

              <p>
                Buat taun 2027 nanti, doaku buat kam tuh banyak banget sayangku. Semoga kam
                selalu sehat dan jangan sering kecapekan. Aku percaya semua hal yang lagi kam
                kejar dan perjuangin dengan pertolongan Tuhan pasti bisa tercapai satu per satu dengan lancar. Aku juga
                berharap kita berdua bisa makin dewasa dan tetap bertumbuh bareng dalam Tuhan. Semoga taun depan
                kita masih bisa jalan-jalan bareng lagi, makan enak bareng lagi, ketawa
                bareng lagi, dan bikin makin banyak cerita baru bareng.
              </p>

              <p>
                Apapun yang nanti kejadian di taun baru, aku pengen kam tau kalau aku
                selalu ada di sini buat kam. Aku nggak pernah ragu buat milih kam, dan aku
                juga nggak pernah capek buat bilang kalau aku sayang banget sama kam.
              </p>

              <p className="letter-closing">
                Happy New Year 2027 yaa sayangku.
                <br />
                Aku selalu sayang sama ndu, cintaku, cantikku, my princess Dea{" "}
                <Heart
                  size={20}
                  fill="currentColor"
                  style={{ display: "inline", verticalAlign: "middle", color: "var(--pink-500)" }}
                />
              </p>

              <div className="letter-video-wrap">
                <motion.button
                  type="button"
                  className="btn-secondary"
                  whileHover={{ scale: 1.04, rotate: -1 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setVideoOpen(true);
                  }}
                >
                  <Play size={17} fill="currentColor" />
                  <span>Ada Video Lucu Nih 🎬</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {videoOpen && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              className="video-modal-content"
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                aria-label="Tutup video"
                onClick={() => setVideoOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="video-modal-frame">
                <video
                  src="/videos/1.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="video-modal-player"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
