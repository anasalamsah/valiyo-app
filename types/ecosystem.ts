export type EcosystemStatus = "live" | "program" | "b2b";

export type EcosystemProduct = {
  id: string;
  name: string;
  tagline: string;
  status: EcosystemStatus;
  statusLabel: string;
  ctaLabel: string;
  href: string;
  /** Sub-products shown as small chips on the card, e.g. Kids -> Learn, Discovery */
  subProducts?: string[];
};
