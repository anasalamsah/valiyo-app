import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Intro, pageMetadata } from "@/components/company/Sections";
import { partnership } from "@/config/company";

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
          <h2>Ceritakan kebutuhan organisasi Anda.</h2>
          <p>
            Sampaikan tujuan, profil peserta atau pengguna, dan perkiraan waktu pelaksanaan. Tim kami
            akan mendiskusikan bentuk kerja sama yang cocok dengan Anda.
          </p>
          <Link href="/kontak" className="v-btn">
            Hubungi Valiyo <ArrowUpRight size={18} />
          </Link>
        </div>
        <div>
          <article>
            <h3>Sekolah dan lembaga kursus</h3>
            <p>
              Sesuaikan akses Valiyo Kids untuk siswa, selenggarakan kelas literasi AI, atau adakan
              pelatihan untuk guru.
            </p>
          </article>
          <article>
            <h3>Perusahaan dan organisasi</h3>
            <p>
              Rancang pelatihan AI untuk tim, diskusikan otomasi pekerjaan rutin, atau kembangkan
              dashboard pemantauan bisnis.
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
