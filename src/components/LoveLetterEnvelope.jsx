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
          {opened ? "Surat Kecil buat Sayangku Dea 💌" : "Ada Satu Surat Kecil buat Kam 💌"}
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
                Hai sayangku, nggak kerasa banget ya kita udah nyampe di akhir taun lagi.
                Kalau diinget-inget, sepanjang setaun ini banyak banget cerita kita yang
                lucu, seru, sampai yang bikin capek juga ada. Tapi aku beneran makasih
                banget sama kam, karena di antara semua itu kam tetep milih bertahan dan
                tetep milih aku. Makasih udah sabar ngadepin aku, makasih udah mau dengerin
                cerita-cerita nggak jelasku, dan makasih udah selalu ada buat aku waktu aku
                lagi butuh ditemenin. Rasanya beda banget jalanin taun ini karena ada kam.
              </p>

              <p>
                Aku juga sering banget mikir, kok bisa ya aku dapet orang sebaik kam. Kam
                tuh beneran hebat banget di mataku. Pinter iya, keren iya, kuat banget
                kalau lagi ngadepin hal-hal yang ribet dan capek. Kadang aku liat kam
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
                Buat taun 2027 nanti, doaku buat kam tuh banyak banget sayangku. Semoga kam
                selalu sehat, jangan sering kecapekan, dan semoga semua hal yang lagi kam
                kejar dan perjuangin bisa tercapai satu per satu dengan lancar. Aku juga
                berharap kita berdua bisa makin dewasa, makin kompak, dan makin rajin
                berdoa biar hubungan kita makin deket sama Tuhan terus. Semoga taun depan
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
