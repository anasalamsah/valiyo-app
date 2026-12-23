import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, Presentation, MonitorCog } from "lucide-react";
import { Hero } from "@/components/company/Hero";
import { SignInRedirect } from "@/components/company/KidsAccess";
import { ContactBand, pageMetadata, ProjectList } from "@/components/company/Sections";
import { company, pillars } from "@/config/company";

export const metadata = pageMetadata(
  "/",
  "Valiyo | Pendidikan, Pelatihan, dan Teknologi",
  company.description,
);
const icons = [GraduationCap, Presentation, MonitorCog];

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <SignInRedirect />
      </Suspense>
      <Hero />
      <nav className="v-pillars" aria-label="Tiga pilar layanan">
        <div className="v-wrap">
          {pillars.map((pillar, i) => {
            const Icon = icons[i];
            return (
              <Link key={pillar.id} href={`/layanan#${pillar.id}`}>
                <Icon size={43} strokeWidth={1.4} aria-hidden="true" />
                <span>
                  <strong>{pillar.name}</strong>
                  {pillar.summary}
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </nav>
      <section className="v-wrap v-section v-split" id="about">
        <Image
          src="/company/kolaborasi.webp"
          alt="Ilustrasi diskusi tim"
          width={1200}
          height={900}
          sizes="(max-width: 740px) 100vw, 45vw"
        />
        <div>
          <p className="v-eyebrow">Tentang Valiyo</p>
          <h2>
            Dari Lampung untuk <em>Indonesia.</em>
          </h2>
          <p>
            Valiyo adalah merek {company.name} yang berbasis di Bandar Lampung. Kami membantu keluarga,
            sekolah, dan perusahaan menggunakan teknologi untuk belajar dan bekerja.
          </p>
          <p>
            Melalui tujuh lini layanan, kami mendampingi anak mengenali potensinya, melatih tim
            menggunakan AI, dan mengembangkan aplikasi untuk bisnis.
          </p>
          <Link href="/tentang" className="v-more">
            Kenali Valiyo <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="v-tint">
        <div className="v-wrap v-section">
          <div className="v-row">
            <div>
              <p className="v-eyebrow">Portofolio</p>
              <h2>Proyek pilihan</h2>
            </div>
            <Link href="/portofolio" className="v-more">
              Lihat semua proyek <ArrowRight size={18} />
            </Link>
          </div>
          <ProjectList featured />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
