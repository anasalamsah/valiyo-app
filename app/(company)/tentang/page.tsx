import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactBand, Intro, pageMetadata } from "@/components/company/Sections";
import { company } from "@/config/company";

export const metadata = pageMetadata("/tentang", "Tentang Kami | Valiyo", company.description);

export default function About() {
  return (
    <>
      <Intro
        label="Tentang kami"
        title="Mengenal Valiyo"
        description={`Valiyo adalah merek ${company.name} yang berbasis di ${company.location}. Kami bekerja di bidang pendidikan, pelatihan profesional, dan pengembangan teknologi.`}
      />
      <section className="v-wrap v-section v-split">
        <Image
          src="/company/kolaborasi.webp"
          width={1200}
          height={900}
          alt="Ilustrasi kolaborasi"
          sizes="(max-width:740px) 100vw, 45vw"
        />
        <div>
          <p className="v-eyebrow">Visi kami</p>
          <h2>Pengembangan manusia dan transformasi digital</h2>
          <p>
            Kami ingin ikut membangun sumber daya manusia Indonesia dan membantu institusi serta
            perusahaan beralih ke cara kerja digital.
          </p>
          <Link className="v-more" href="/layanan">
            Kenali layanan kami <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="v-tint">
        <div className="v-wrap v-section v-split">
          <div>
            <p className="v-eyebrow">Misi kami</p>
            <h2>Yang kami kerjakan</h2>
            <ul className="v-missions">
              <li>Merancang pembelajaran yang relevan dengan kebutuhan peserta.</li>
              <li>Meningkatkan keterampilan melalui pelatihan praktis.</li>
              <li>Mendampingi institusi dan perusahaan menerapkan teknologi digital.</li>
              <li>Mengembangkan perangkat lunak yang efektif dan berkelanjutan.</li>
            </ul>
          </div>
          <div className="v-founders">
            <p className="v-eyebrow">Pendiri</p>
            <h3>Amanda Cindy Marantika</h3>
            <p>Founder</p>
            <h3>Anas Rosyid Alamsah</h3>
            <p>Co-Founder</p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
