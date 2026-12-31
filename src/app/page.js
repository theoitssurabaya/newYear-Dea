import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  PDKT_PHOTOS,
  FIRST_DATE_PHOTOS,
  BIRTHDAY_SPOTLIGHTS,
  PASKAH_PHOTOS,
  NATAL_PHOTOS,
  OTHER_DATES_PHOTOS,
} from "@/data/memories";
import FadeUp from "@/components/FadeUp";
import NewYearCountdown from "@/components/NewYearCountdown";
import DaysTogether from "@/components/DaysTogether";
import DeaMarquee from "@/components/DeaMarquee";
import PhotoGallery from "@/components/PhotoGallery";
import LoveLetterEnvelope from "@/components/LoveLetterEnvelope";

export default function HomePage() {
  return (
    <>
      <div className="hero-screen">
        {/* Hero */}
        <section className="hero-card">
        <FadeUp>
          <h1 className="hero-title">
            Selamat Tahun Baru 2027,{" "}
            <span className="gradient-text">Sayangku Dea</span> ❤️
          </h1>

          <p className="hero-handwriting">
            buat orang yang aku sayang selalu, Dea Kristin Ginting
          </p>

          <p className="hero-desc">
            A little something i made for you. Scroll down slowly ya my love.
          </p>

          <NewYearCountdown />
          <DaysTogether />

          <a href="#pdkt" className="scroll-cue" aria-label="Scroll ke bawah">
            <ChevronDown size={20} />
          </a>
        </FadeUp>
      </section>

        {/* Dea Marquee */}
        <DeaMarquee />
      </div>

      {/* Bab 1 · PDKT */}
      <section id="pdkt" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              From Shy to <span className="gradient-text">Falling Hard</span>
            </h2>
          </FadeUp>
        </div>

        <PhotoGallery photos={PDKT_PHOTOS} />

        <FadeUp>
          <div className="note-card">
            <p>
              Lucu banget yaa kalau inget masa ini. Ternyata dari makan nasi krawu, nasi
              padang, dan ketemu di gereja aja udah cukup bikin aku yakin kalau kam orangnya.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* Bab 2 · First Date */}
      <section id="first-date" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              Awal Cerita <span className="gradient-text">Manis Kita</span>
            </h2>
          </FadeUp>
        </div>

        <PhotoGallery photos={FIRST_DATE_PHOTOS} columns="two" />

        <FadeUp>
          <div className="note-card">
            <p>
              Kalau disuruh ngulang waktu dari hari pertama ini, aku tetep bakal milih kam,
              lagi dan lagi. Nggak pernah ada kata ragu buat milih sayangku Dea.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* Bab 3 · Birthdays */}
      <section id="birthdays" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              Hari Spesial <span className="gradient-text">Kam dan Aku</span>
            </h2>
          </FadeUp>
        </div>

        <div className="spotlight-grid">
          {BIRTHDAY_SPOTLIGHTS.map((person, idx) => (
            <FadeUp key={person.src} delay={idx * 0.08}>
              <article className={`spotlight-card${person.tone === "blue" ? " blue" : ""}`}>
                <div className="spotlight-img-wrap">
                  <Image
                    src={person.src}
                    alt={person.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: "cover", objectPosition: "center 20%" }}
                  />
                </div>
                <p className={`spotlight-label${person.tone === "blue" ? " blue" : ""}`}>
                  {person.badge}
                </p>
                <p className="spotlight-date font-handwriting">{person.date}</p>
              </article>
            </FadeUp>
          ))}
        </div>
        <FadeUp>
          <div className="note-card">
            <p>
              Seneng banget bisa ikut ngerayain ultah kam, terus ultah aku juga rasanya
              makin rame karena ada kam. Sehat-sehat terus yaa sayangku, semoga tahun
              depan kita akan ngerayain ultah bareng lagi yaa.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* Bab 4 · Paskah */}
      <section id="paskah" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              Makin Deket <span className="gradient-text">Sama Tuhan Bareng</span>
            </h2>
          </FadeUp>
        </div>

        <PhotoGallery photos={PASKAH_PHOTOS} columns="two" />

        <FadeUp>
          <div className="note-card">
            <p>
              Bisa ngerayain Paskah bareng kam tuh bikin aku makin bersyukur. Doaku
              sederhana aja yaa sayangku, semoga iman kita sama-sama makin kuat, makin
              rajin berdoa, dan biarkan Tuhan yang selalu memimpin hubungan kita.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* Bab 5 · Natal */}
      <section id="natal" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              Hangatnya Natal <span className="gradient-text">Bareng Ndu</span>
            </h2>
          </FadeUp>
        </div>

        <PhotoGallery photos={NATAL_PHOTOS} columns="two" />

        <FadeUp>
          <div className="note-card">
            <p>
              Dari semua kado Natal di dunia, kado paling manis buat aku ya sudah jelas kam.
              Makasih yaa udah jadi rumah yang nyaman dan bikin adem tiap hari buat
              aku cantikku.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* Penutup · Momen Lucu Kita & Surat */}
      <section id="momen-lucu" className="story-section">
        <div className="section-head">
          <FadeUp>
            <h2 className="section-title">
              Jalan-Jalan dan <span className="gradient-text">Momen Lucu Kita</span>
            </h2>
          </FadeUp>
        </div>

        <PhotoGallery photos={OTHER_DATES_PHOTOS} />

        <FadeUp>
          <LoveLetterEnvelope />
        </FadeUp>
      </section>
    </>
  );
}
