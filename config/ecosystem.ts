import { partnership, pillars } from "@/config/company";
import { PRODUCT_URLS } from "@/config/products";
import type { EcosystemProduct } from "@/types/ecosystem";

// The application menu keeps the existing direct Learn shortcut for families.
export const ecosystemProducts: EcosystemProduct[] = [
  {
    id: "kids",
    name: "Valiyo Kids",
    tagline: "Learn, play, and discover potential.",
    status: "live",
    statusLabel: "Live",
    ctaLabel: "Explore Kids",
    href: PRODUCT_URLS.learn,
    subProducts: ["Valiyo Learn", "Valiyo Discovery"],
  },
  ...pillars.flatMap((pillar) =>
    pillar.services
      .filter((service) => service.href !== "/kids")
      .map((service) => ({
        id: service.name.toLowerCase().replaceAll(" ", "-"),
        name: service.name,
        tagline: pillar.summary,
        status: "program" as const,
        statusLabel: pillar.name,
        ctaLabel: "Lihat layanan",
        href: `/layanan#${pillar.id}`,
      })),
  ),
  {
    id: "b2b",
    name: partnership.name,
    tagline: "Kemitraan untuk sekolah, perusahaan, dan institusi.",
    status: "b2b",
    statusLabel: "B2B",
    ctaLabel: "Kemitraan",
    href: partnership.href,
  },
];
