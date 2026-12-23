import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Intro, pageMetadata } from "@/components/company/Sections";
import { company } from "@/config/company";

const description =
  "Diskusikan kebutuhan training, kerja sama, atau akses Valiyo Kids melalui WhatsApp dan email resmi Valiyo.";
export const metadata = pageMetadata("/kontak", "Hubungi Kami | Valiyo", description);

export default function Contact() {
  return (
    <>
      <Intro label="Kontak" title="Hubungi Valiyo" description={description} />
      <div className="v-wrap v-section v-split">
        <section aria-label="Kontak langsung">
          <a className="v-direct" href={company.whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            <span>
              WhatsApp<strong>{company.whatsapp}</strong>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a className="v-direct" href={`mailto:${company.email}`}>
            <Mail aria-hidden="true" />
            <span>
              Email<strong>{company.email}</strong>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </section>
        <section className="v-location">
          <MapPin size={32} strokeWidth={1.5} />
          <h3>{company.name}</h3>
          <p>{company.location}</p>
          <a className="v-more" href={company.instagram} target="_blank" rel="noreferrer">
            Instagram @valiyo.id <ArrowUpRight size={16} />
          </a>
        </section>
      </div>
    </>
  );
}
