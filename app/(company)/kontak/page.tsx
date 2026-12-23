import { ArrowUpRight, MapPin } from "lucide-react";
import { Intro, pageMetadata } from "@/components/company/Sections";
import { company } from "@/config/company";

const description =
  "Untuk pertanyaan tentang layanan, akses Valiyo Kids, atau kerja sama institusi, kirim pesan ke akun Instagram Valiyo.";
export const metadata = pageMetadata("/kontak", "Hubungi Kami | Valiyo", description);

export default function Contact() {
  return (
    <>
      <Intro label="Kontak" title="Hubungi Valiyo" description={description} />
      <div className="v-wrap v-section v-split">
        <section>
          <h2>Instagram</h2>
          <p>
            Sebutkan layanan yang Anda minati dan apa yang ingin Anda capai. Untuk bantuan akun, jaga
            kerahasiaan kata sandi dan data pribadi anak.
          </p>
          <a className="v-btn" href={company.instagram} target="_blank" rel="noreferrer">
            Buka @valiyo.id <ArrowUpRight size={18} />
          </a>
        </section>
        <section className="v-founders">
          <MapPin size={32} strokeWidth={1.5} />
          <h3>{company.name}</h3>
          <p>{company.location}</p>
        </section>
      </div>
    </>
  );
}
