import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Intro, pageMetadata } from "@/components/company/Sections";
import { company, partnership } from "@/config/company";

export const metadata = pageMetadata("/kemitraan", "Kemitraan | Valiyo B2B", partnership.description);

export default function Partnerships() {
  return (
    <>
      <Intro
        label="Valiyo B2B"
        title="Kemitraan untuk institusi"
        description={partnership.description}
      />
      <section className="v-wrap v-section v-split v-partner">
        <div>
          <h2>Rancang program bersama kami.</h2>
          <p>
            Sampaikan tujuan, profil peserta atau pengguna, dan perkiraan waktu pelaksanaan. Tim kami
            akan mendiskusikan bentuk kerja sama yang cocok dengan Anda.
          </p>
          <div className="v-actions">
            <a href={company.whatsappUrl} className="v-btn" target="_blank" rel="noreferrer">
              Chat WhatsApp <ArrowUpRight size={18} />
            </a>
            <a href={`mailto:${company.email}`} className="v-btn v-outline">
              Kirim Email <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div>
          <article>
            <h3>Perusahaan dan organisasi</h3>
            <p>
              Mulai dengan in-house training AI untuk tim. Kami juga bisa mendampingi penerapan AI,
              membantu otomasi pekerjaan rutin, atau mengembangkan dashboard bisnis.
            </p>
          </article>
          <article>
            <h3>Sekolah dan lembaga kursus</h3>
            <p>
              Adakan workshop AI untuk guru, selenggarakan kelas literasi digital bagi siswa, atau
              sesuaikan akses Valiyo Kids dengan kebutuhan lembaga Anda.
            </p>
          </article>
          <Link className="v-more" href="/portofolio">
            Lihat pengalaman kami <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
