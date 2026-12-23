import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactBand, Intro, pageMetadata } from "@/components/company/Sections";
import { partnership, pillars } from "@/config/company";

export const metadata = pageMetadata(
  "/layanan",
  "Layanan | Valiyo",
  "Jelajahi tujuh layanan Valiyo untuk keluarga, sekolah, profesional, dan perusahaan.",
);

export default function Services() {
  return (
    <>
      <Intro
        label="Layanan kami"
        title="Tiga pilar, tujuh layanan"
        description="Temukan program training AI untuk tim Anda, pilih kelas pengembangan diri, atau jelajahi layanan pendidikan dan teknologi Valiyo."
      />
      <div className="v-wrap">
        {pillars.map(({ id, name, services }) => (
          <section key={id} id={id} className="v-section v-split v-service">
            <div>
              <h2>{name}</h2>
              <Image
                src={`/company/${id}.webp`}
                width={1024}
                height={506}
                alt=""
                sizes="(max-width:740px) 100vw, 42vw"
              />
              {id === "pelatihan" && (
                <Link className="v-more" href="/portofolio">
                  Lihat pengalaman training <ArrowRight size={18} />
                </Link>
              )}
            </div>
            <div>
              {services.map((service) => (
                <Link className="v-line" href={service.href} key={service.name}>
                  <h3>
                    {service.name}
                    <ArrowRight size={19} />
                  </h3>
                  <p>{service.description}</p>
                  <span>{service.action ?? "Tanyakan layanan"}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <section className="v-section v-split v-service">
          <div>
            <p className="v-eyebrow">Kemitraan institusi</p>
            <h2>{partnership.name}</h2>
          </div>
          <div>
            <p>{partnership.description}</p>
            <Link href={partnership.href} className="v-more">
              Jajaki kemitraan <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </div>
      <ContactBand />
    </>
  );
}
