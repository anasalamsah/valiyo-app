export const company = {
  name: "PT Alfatih Digitama Sedaya",
  location: "Bandar Lampung, Indonesia",
  url: "https://www.valiyo.id",
  email: "admin@valiyo.id",
  whatsapp: "0853 8474 2499",
  whatsappUrl: "https://wa.me/6285384742499",
  instagram: "https://www.instagram.com/valiyo.id/",
  title: "Valiyo | Training, Education & Technology",
  description:
    "Valiyo menyediakan in-house training dan workshop AI untuk perusahaan dan sekolah, program belajar untuk keluarga, serta solusi teknologi untuk bisnis.",
};

export const team = [
  {
    name: "Amanda Cindy Marantika",
    roles: "Founder • Strategy • Partnership",
    bio: "Amanda menentukan arah bisnis Valiyo dan membangun kemitraan dengan sekolah, perusahaan, dan institusi.",
  },
  {
    name: "Anas Rosyid Alamsah",
    roles: "Product • Development • Growth",
    bio: "Sebagai Co-Founder, Anas memimpin pengembangan produk dan memperluas jangkauan layanan Valiyo.",
  },
  {
    name: "Qotrun Nada Nafiah",
    roles: "Quality • Brand • Experience",
    bio: "Nada menjaga kualitas program dan memastikan pengalaman peserta mencerminkan karakter brand Valiyo.",
  },
];

export const navigation = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/kemitraan", label: "Kemitraan" },
  { href: "/kontak", label: "Kontak" },
];

export const pillars = [
  {
    id: "pelatihan",
    name: "Training",
    summary: "In-house training dan workshop AI untuk tim Anda.",
    services: [
      {
        name: "Valiyo Training",
        description:
          "In-house training, workshop, dan pendampingan adopsi AI untuk perusahaan dan institusi. Kami menyesuaikan materi dan latihan dengan tugas sehari-hari peserta.",
        href: company.whatsappUrl,
        action: "Diskusikan training via WhatsApp",
      },
      {
        name: "Valiyo Skill",
        description:
          "Kelas praktis bagi mahasiswa, karyawan, dan profesional. Topik meliputi dasar AI, personal branding, pembuatan produk digital, dan Meta Ads.",
        href: "/kontak",
      },
    ],
  },
  {
    id: "pendidikan",
    name: "Education",
    summary: "Pembelajaran untuk anak, pelajar, dan pendidik.",
    services: [
      {
        name: "Valiyo Kids",
        description:
          "Anak usia 2–12 tahun belajar melalui permainan dan misi di Valiyo Learn. Orang tua dapat mengenali potensi anak lewat Valiyo Discovery.",
        href: "/kids",
        action: "Jelajahi Valiyo Kids",
      },
      {
        name: "Valiyo Students",
        description:
          "Siswa sekolah mempelajari literasi digital, dasar-dasar kecerdasan buatan, dan cara menggunakan AI generatif dalam kegiatan belajar.",
        href: "/kontak",
      },
      {
        name: "Valiyo Teacher",
        description:
          "Pelatihan untuk membantu guru merancang materi dan kegiatan belajar menggunakan AI serta teknologi pembelajaran.",
        href: "/kontak",
      },
    ],
  },
  {
    id: "teknologi",
    name: "Technology",
    summary: "Perangkat lunak dan otomasi untuk bisnis.",
    services: [
      {
        name: "Valiyo Software Production",
        description:
          "Pengembangan aplikasi, dashboard penjualan dan pemasaran, sistem pemantauan operasional, serta otomasi sesuai alur kerja bisnis.",
        href: "/kontak",
        action: "Diskusikan proyek",
      },
    ],
  },
];

export const partnership = {
  name: "Valiyo B2B",
  description:
    "Kami merancang training AI untuk perusahaan, sekolah, dan institusi. Mitra juga dapat menyesuaikan akses program belajar atau bekerja sama dengan kami untuk mengembangkan software.",
  href: "/kemitraan",
};

export const projects = [
  {
    title: "AI for Workplace Productivity",
    client: "PLN Indonesia Power UBP Grati",
    category: "Pelatihan",
    detail:
      "Pelatihan internal di Pasuruan pada Desember 2026 membahas pemanfaatan AI dalam pekerjaan sehari-hari di lingkungan perusahaan.",
  },
  {
    title: "AI for Next Level Teacher",
    client: "Yayasan Pendidikan Islam Raudlatul Munawwarah",
    category: "Pendidikan",
    detail:
      "Pada Mei 2026, Valiyo mengadakan pelatihan bagi guru di Pringsewu tentang cara memanfaatkan AI untuk mendukung kegiatan mengajar.",
  },
  {
    title: "Akses belajar Valiyo Kids",
    client: "Kindora English Course",
    category: "Kemitraan",
    detail:
      "Sejak Juni 2026, Valiyo dan Kindora bekerja sama untuk menyesuaikan akses Valiyo Kids dengan kebutuhan siswa di lembaga kursus.",
  },
  {
    title: "AI for Employee Productivity",
    client: "Kelas daring untuk karyawan",
    category: "Pelatihan",
    detail:
      "Kelas yang dimulai pada Agustus 2026 ini membahas dasar AI, pengembangan identitas profesional, pembuatan produk digital, dan Meta Ads melalui Zoom.",
  },
  {
    title: "AI Fundamental & Generative AI",
    client: "Pelajar peserta Valiyo Students",
    category: "Pendidikan",
    detail:
      "Program Valiyo Students yang dimulai pada April 2026 memperkenalkan konsep dasar AI dan penggunaan AI generatif kepada siswa sekolah.",
  },
];
