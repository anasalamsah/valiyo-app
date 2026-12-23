import Link from "next/link";
import { pageMetadata } from "@/components/company/Sections";

export const metadata = pageMetadata(
  "/privacy",
  "Privasi | Valiyo",
  "Informasi mengenai pengolahan data pengguna Valiyo Kids.",
);

export default function Privacy() {
  return (
    <article className="v-wrap v-section v-legal">
      <p className="v-eyebrow">Valiyo</p>
      <h1>Privasi pengguna</h1>
      <p>
        Valiyo, brand di bawah PT Alfatih Digitama Sedaya, menggunakan data akun dan profil anak untuk
        menyediakan layanan belajar dan laporan bagi keluarga.
      </p>
      <h2>Akun dan akses</h2>
      <p>
        Ketika Anda masuk dengan Google atau email, Firebase Authentication menangani proses masuk.
        Valiyo menyimpan identitas akun seperti nama, alamat email, foto profil jika tersedia, waktu
        masuk, dan akses produk di Cloud Firestore.
      </p>
      <h2>Profil dan kegiatan anak</h2>
      <p>
        Orang tua atau wali dapat membuat dan mengelola profil anak melalui dashboard. Informasi yang
        diisi dapat mencakup nama, tanggal lahir, jenis kelamin, dan avatar. Learn menyimpan progres,
        aktivitas, dan poin belajar. Discovery menyimpan jawaban observasi, ringkasan, serta laporan
        penilaian.
      </p>
      <h2>Pemrosesan dengan AI</h2>
      <p>
        Jika analisis AI diaktifkan, Discovery dapat mengirim nama, usia, sekolah, aktivitas favorit,
        dan skor hasil observasi anak ke Google Gemini untuk menyusun rekomendasi. Jika analisis AI
        tidak tersedia, sistem dapat menyusun laporan menggunakan perhitungan internal.
      </p>
      <h2>Penyimpanan pada perangkat</h2>
      <p>
        Peramban menyimpan sesi masuk, penanda sesi, dan pilihan profil anak untuk memudahkan Anda
        melanjutkan kegiatan. Keluar dari akun setelah menggunakan perangkat bersama.
      </p>
      <h2>Mengelola data</h2>
      <p>
        Untuk pertanyaan tentang penyimpanan, koreksi, atau permintaan penghapusan data akun dan
        laporan, <Link href="/kontak">hubungi Valiyo</Link>. Hindari mengirim kata sandi atau laporan
        anak lewat media sosial.
      </p>
    </article>
  );
}
