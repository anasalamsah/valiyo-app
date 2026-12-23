import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactBand, Intro, pageMetadata } from "@/components/company/Sections";
import { company, team } from "@/config/company";

export const metadata = pageMetadata(
  "/tentang",
  "Tentang Kami | Valiyo",
  "Kenali tim Valiyo di balik program training, pendidikan, dan layanan teknologi dari Bandar Lampung.",
);

export default function About() {
  return (
    <>
      <Intro
        label="Tentang kami"
        title="Mengenal Valiyo"
        description={`Valiyo adalah brand di bawah ${company.name} yang berbasis di ${company.location}. Kami berfokus pada training untuk perusahaan dan institusi, serta menyediakan program pendidikan dan solusi teknologi.`}
      />
      <section className="v-wrap v-section" id="tim">
        <h2>
          Tim <em>Valiyo</em>
        </h2>
        <div className="v-team">
          {team.map(({ name, roles, bio }) => (
            <article key={name}>
              <h3>{name}</h3>
              <p lang="en">{roles}</p>
              <p>{bio}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="v-tint">
        <div className="v-wrap v-section v-split">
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
          <div>
            <p className="v-eyebrow">Misi kami</p>
            <h2>Yang kami kerjakan</h2>
            <ul className="v-missions">
              <li>Meningkatkan keterampilan melalui pelatihan praktis.</li>
              <li>Merancang pembelajaran yang relevan dengan kebutuhan peserta.</li>
              <li>Mendampingi institusi dan perusahaan menerapkan teknologi digital.</li>
              <li>Mengembangkan perangkat lunak yang efektif dan berkelanjutan.</li>
            </ul>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
