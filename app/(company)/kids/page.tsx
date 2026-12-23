import { Plus } from "lucide-react";
import { KidsAccess } from "@/components/company/KidsAccess";
import { Intro, pageMetadata } from "@/components/company/Sections";
import { LearnIllustration } from "@/components/home/LearnIllustration";
import { DiscoveryIllustration } from "@/components/home/DiscoveryIllustration";

const description =
  "Kenali potensi anak usia 2–12 tahun dan ajak mereka belajar lewat permainan, misi, dan aktivitas yang sesuai dengan tahap perkembangannya.";
export const metadata = pageMetadata("/kids", "Valiyo Kids | Learn & Discovery", description);

const questions = [
  [
    "Bagaimana cara masuk dengan akun lama?",
    "Pilih Masuk Valiyo Kids. Gunakan akun Google atau email yang sama seperti sebelumnya. Dari dashboard, pilih profil anak dan buka produk yang sudah aktif.",
  ],
  [
    "Harus mulai dari Discovery atau Learn?",
    "Untuk mengenali minat dan kekuatan anak, mulai dari Discovery. Jika ingin langsung mencoba misi belajar, buka Learn. Keduanya bisa diakses sesuai produk yang aktif di akun Anda.",
  ],
  [
    "Apakah perlu mengunduh aplikasi?",
    "Learn dan Discovery dapat dibuka dari peramban di ponsel atau komputer.",
  ],
  [
    "Bagaimana jika akses belum aktif?",
    "Pastikan Anda masuk dengan akun yang digunakan saat mendaftar. Jika produk masih terkunci, hubungi Valiyo melalui halaman Kontak.",
  ],
];

export default function Kids() {
  return (
    <>
      <Intro label="Pendidikan anak" title="Valiyo Kids" description={description} />
      <div className="v-wrap v-section v-kids">
        <div className="v-split">
          <section>
            <LearnIllustration />
            <h2>Valiyo Learn</h2>
            <p>
              Pilih profil anak dan akademi untuk memulai misi. Anak bisa melatih logika, pemecahan
              masalah, dan dasar pemrograman sambil mengumpulkan poin.
            </p>
            <KidsAccess product="learn" />
          </section>
          <section>
            <DiscoveryIllustration />
            <h2>Valiyo Discovery</h2>
            <p>
              Jawab pertanyaan tentang kebiasaan anak. Laporan Discovery membantu orang tua memahami
              kekuatan, gaya belajar, dan aktivitas yang bisa dicoba di rumah.
            </p>
            <KidsAccess product="discovery" />
          </section>
        </div>
        <section className="v-faq" id="faq">
          <h2>Pertanyaan orang tua</h2>
          <div className="v-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
