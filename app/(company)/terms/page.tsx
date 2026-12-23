import Link from "next/link";
import { pageMetadata } from "@/components/company/Sections";

export const metadata = pageMetadata(
  "/terms",
  "Syarat Penggunaan | Valiyo",
  "Penggunaan akun keluarga, akses belajar, dan laporan Discovery.",
);

export default function Terms() {
  return (
    <article className="v-wrap v-section v-legal">
      <p className="v-eyebrow">Valiyo</p>
      <h1>Syarat penggunaan</h1>
      <p>
        Valiyo adalah brand di bawah PT Alfatih Digitama Sedaya. Ketentuan ini menjelaskan penggunaan situs
        Valiyo dan layanan Valiyo Kids.
      </p>
      <h2>Akun keluarga</h2>
      <p>
        Orang tua atau wali mengelola akun keluarga, mengisi informasi profil anak yang berada dalam
        tanggung jawabnya, dan mendampingi anak selama menggunakan layanan. Jaga kerahasiaan akses akun
        Anda.
      </p>
      <h2>Akses produk</h2>
      <p>
        Valiyo Learn dan Valiyo Discovery memiliki akses masing-masing. Gunakan akun yang terdaftar
        untuk melihat produk aktif di dashboard. Bila akses berbeda dari yang Anda terima,{" "}
        <Link href="/kontak">hubungi Valiyo</Link>.
      </p>
      <h2>Hasil Discovery</h2>
      <p>
        Laporan disusun dari observasi orang tua dan dapat menggunakan AI. Gunakan hasilnya sebagai
        panduan kegiatan belajar. Untuk diagnosis atau saran klinis, berkonsultasilah dengan tenaga
        profesional yang sesuai.
      </p>
      <h2>Program institusi</h2>
      <p>
        Ruang lingkup, jadwal, dan akses untuk pelatihan atau pengembangan perangkat lunak mengikuti
        kesepakatan dengan masing-masing mitra.
      </p>
      <p>
        Baca <Link href="/privacy">informasi privasi</Link> untuk memahami penggunaan data dalam
        layanan kami.
      </p>
    </article>
  );
}
