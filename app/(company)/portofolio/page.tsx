import { ContactBand, Intro, pageMetadata, ProjectList } from "@/components/company/Sections";

const description =
  "Kenali program AI untuk karyawan, guru, dan pelajar, serta kerja sama Valiyo dengan lembaga pendidikan.";
export const metadata = pageMetadata("/portofolio", "Portofolio | Valiyo", description);

export default function Portfolio() {
  return (
    <>
      <Intro label="Portofolio" title="Pengalaman kami" description={description} />
      <section className="v-wrap v-section" aria-label="Proyek dan program">
        <ProjectList />
      </section>
      <ContactBand />
    </>
  );
}
