"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    image: "valiyo",
    label: "Education · Training · Technology",
    heading: "Empowering People.",
    emphasis: "Engineering the Future.",
    description:
      "Valiyo mengembangkan potensi manusia dan mendukung transformasi digital melalui pendidikan, pelatihan profesional, dan solusi teknologi.",
    href: "/layanan",
    action: "Jelajahi Layanan",
  },
  {
    image: "pelatihan",
    label: "Valiyo Training",
    heading: "Keterampilan baru.",
    emphasis: "Untuk tim Anda.",
    description:
      "Bantu tim Anda memanfaatkan AI dalam pekerjaan sehari-hari melalui pelatihan dan lokakarya yang disesuaikan dengan kebutuhan perusahaan.",
    href: "/layanan#pelatihan",
    action: "Lihat Pelatihan",
  },
  {
    image: "teknologi",
    label: "Valiyo Software Production",
    heading: "Dari data bisnis",
    emphasis: "ke keputusan.",
    description:
      "Pantau penjualan, pemasaran, dan kegiatan operasional lewat dashboard dan aplikasi yang mengikuti cara kerja bisnis Anda.",
    href: "/layanan#teknologi",
    action: "Lihat Solusi",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  function change(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section className="v-hero" aria-label="Sorotan Valiyo" aria-roledescription="karusel">
      <div className={`v-scene v-scene-${slide.image}`} key={slide.image}>
        <Image
          src={`/company/${slide.image}.webp`}
          fill
          sizes="(max-width: 740px) 100vw, 70vw"
          alt=""
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="v-wrap v-hero-inside">
        <div className="v-hero-copy" aria-live="polite" aria-atomic="true">
          <p className="v-eyebrow">{slide.label}</p>
          <h1 lang={index === 0 ? "en" : "id"}>
            {slide.heading}
            <br />
            <em>{slide.emphasis}</em>
          </h1>
          <p className="v-lead">{slide.description}</p>
          <div className="v-actions">
            <Link className="v-btn" href={slide.href}>
              {slide.action} <ArrowRight size={18} />
            </Link>
            <Link className="v-btn v-outline" href="/kemitraan">
              Diskusi Kemitraan <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className="v-controls">
          <button aria-label="Sorotan sebelumnya" onClick={() => change(-1)}>
            <ArrowLeft size={18} />
          </button>
          <button aria-label="Sorotan berikutnya" onClick={() => change(1)}>
            <ArrowRight size={18} />
          </button>
          <span className="v-index">0{index + 1}</span>
          <span className="v-track">
            <span style={{ width: `${(100 * (index + 1)) / slides.length}%` }} />
          </span>
          <span>0{slides.length}</span>
        </div>
      </div>
    </section>
  );
}
