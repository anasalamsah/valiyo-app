import { ContactBand, Intro, pageMetadata, ProjectList } from "@/components/company/Sections";

const description =
  "Jelajahi pengalaman Valiyo dalam corporate training, workshop AI untuk guru dan pelajar, serta kemitraan dengan lembaga pendidikan.";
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
