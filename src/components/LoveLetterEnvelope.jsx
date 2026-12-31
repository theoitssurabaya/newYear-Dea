"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail, MailOpen } from "lucide-react";

export default function LoveLetterEnvelope() {
  const [opened, setOpened] = useState(false);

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
        <motion.div
          className="envelope-seal"
          animate={opened ? { scale: 1.08, rotate: 360 } : { scale: [1, 1.06, 1] }}
          transition={
            opened
              ? { duration: 0.55 }
              : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          {opened ? <MailOpen size={30} /> : <Mail size={30} />}
        </motion.div>

        <h2 style={{ fontSize: "clamp(1.45rem, 3.2vw, 2rem)" }}>
          {opened ? "Surat Kecil buat Sayangku Dea 💌" : "Ada 1 Surat Kecil buat Kam 💌"}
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
              <h3 className="letter-title">Happy New Year 2027, My Princess Dea ❤️</h3>

              <p>
                Haiii sayangku Dea Kristin Ginting! Nggak kerasa ya kita udah sampe di akhir
                taun lagi. Makasih banyak yaa udah mau nemenin aku, dengerin cerita random
                aku, ketawa bareng hal receh, dan tetep sabar waktu kita sama-sama capek.
                Bareng ndu tuh rasanya selalu adem banget.
              </p>

              <p>
                Kalau nanti pikiran kam lagi rame dan mulai minder lagi, inget surat kecil
                ini yaa: kam tuh udah cantik banget apa adanya, gausah minder lagi yaa. Aku
                bersyukur terus karena bisa jalan bareng kam sampe sejauh ini hehe.
              </p>

              <p>
                Buat taun 2027 nanti, doaku simple aja kok sayangku. Semoga kita berdua
                makin sehat, makin rajin berdoa, makin deket sama Tuhan, dan makin saling
                nguatin tiap hari. Aku pengen liat kam makin pede, makin pinter, dan makin
                sayang sama diri ndu sendiri — dan aku mau tetep jadi orang yang paling
                seneng liat kam berhasil nanti hehe.
              </p>

              <p>
                Yuk di taun baru ini kita bikin lebih banyak foto lucu, nyobain tempat makan
                baru, cerita lebih jujur, dan ga lupa saling bilang makasih. Aku sayang
                selalu sama ndu, sekarang sampe seterusnya yaa.
              </p>

              <p className="letter-closing">
                Makasih yaa udah mau nemenin aku terus,
                <br />
                sayangku, cintaku, cantikku, Dea{" "}
                <Heart
                  size={20}
                  fill="currentColor"
                  style={{ display: "inline", verticalAlign: "middle", color: "var(--pink-500)" }}
                />
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
