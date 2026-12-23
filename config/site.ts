import { company } from "@/config/company";
import type { NavLink } from "@/types/journey";

export const siteConfig = {
  name: "Valiyo",
  tagline: "Training. Education. Technology.",
  description: company.description,
};

export const navLinks: NavLink[] = [
  { label: "About", href: "/tentang" },
  { label: "Valiyo Kids", href: "/kids" },
  { label: "FAQ", href: "/kids#faq" },
];
