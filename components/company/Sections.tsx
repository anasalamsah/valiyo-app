import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { company, projects } from "@/config/company";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, company.url).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      siteName: "Valiyo",
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: company.url + (path === "/" ? "/company/pelatihan.webp" : "/company/valiyo.webp"),
          alt: "Valiyo",
        },
      ],
    },
  };
}

export function Intro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="v-intro">
      <div className="v-wrap">
        <p className="v-eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="v-lead">{description}</p>
      </div>
    </div>
  );
}

export function ProjectList({ featured = false }: { featured?: boolean }) {
  return (
    <div className="v-list">
      {(featured ? projects.slice(0, 3) : projects).map((project) => (
        <details key={project.title}>
          <summary>
            <span className="v-category">{project.category}</span>
            <span>
              {project.title}
              <small>{project.client}</small>
            </span>
            <Plus aria-hidden="true" />
          </summary>
          <p>{project.detail}</p>
        </details>
      ))}
    </div>
  );
}

export function ContactBand() {
  return (
    <section className="v-contact">
      <div className="v-wrap v-row">
        <div>
          <p className="v-eyebrow">Valiyo Training</p>
          <h2>Rencanakan pelatihan untuk tim Anda.</h2>
        </div>
        <Link href="/kontak" className="v-btn">
          Hubungi Kami <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
