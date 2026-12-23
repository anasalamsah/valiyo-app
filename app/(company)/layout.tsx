import Link from "next/link";
import Image from "next/image";
import localFont from "next/font/local";
import { ArrowUpRight } from "lucide-react";
import { company, navigation } from "@/config/company";
import { Header } from "@/components/company/Header";
import "./company.css";

const sans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--v-sans",
});

const serif = localFont({
  src: [
    { path: "./fonts/newsreader-latin-standard-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-latin-standard-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--v-serif",
});

export const metadata = { icons: { apple: "/company/icon.png" } };

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`valiyo ${sans.variable} ${serif.variable}`}>
      <a className="v-skip" href="#konten">
        Lewati ke isi
      </a>
      <Header />
      <main id="konten">{children}</main>
      <footer className="v-footer">
        <div className="v-wrap">
          <div className="v-footer-grid">
            <div>
              <Link href="/">
                <Image src="/company/logo.png" unoptimized width={132} height={36} alt="Valiyo" />
              </Link>
              <p>
                {company.name}
                <br />
                {company.location}
              </p>
            </div>
            <div>
              <strong>Perusahaan</strong>
              {navigation.slice(1, 5).map(({ href, label }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <strong>Valiyo Kids</strong>
              <Link href="/kids">Learn &amp; Discovery</Link>
              <Link href="/kids#faq">Pertanyaan umum</Link>
              <Link href="/login">Masuk ke akun</Link>
            </div>
            <div>
              <strong>Terhubung</strong>
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp {company.whatsapp}
              </a>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <a href={company.instagram} target="_blank" rel="noreferrer">
                Instagram <ArrowUpRight size={14} />
              </a>
              <Link href="/kontak">Kontak</Link>
            </div>
          </div>
          <div className="v-credit">
            <span>
              © {new Date().getFullYear()} {company.name}
            </span>
            <Link href="/privacy">Privasi</Link>
            <Link href="/terms">Syarat Penggunaan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
