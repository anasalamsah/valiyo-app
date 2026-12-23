"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/hooks/useAuth";
import { hasProductAccess } from "@/lib/firestore/access";
import { PRODUCT_URLS } from "@/config/products";
import type { ProductId } from "@/types/access";

// proxy.ts sends signed-out visitors from protected routes to /?auth=required.
export function SignInRedirect() {
  const params = useSearchParams();
  const router = useRouter();
  const { loading, user } = useAuth();
  const required = params.get("auth") === "required";

  useEffect(() => {
    if (!loading && required) router.replace(user ? "/dashboard" : "/login");
  }, [loading, required, user, router]);
  return null;
}

export function KidsAccess({ product }: { product: ProductId }) {
  const { user, access, profile, profileLoading } = useAuth();
  const name = product === "learn" ? "Learn" : "Discovery";
  if (!user)
    return (
      <Link href="/login" className="v-more">
        Masuk untuk membuka {name} <ArrowRight size={17} />
      </Link>
    );
  if (profileLoading) return <p role="status">Memeriksa akses…</p>;
  if (!hasProductAccess(access, profile, product)) {
    return (
      <Link href="/dashboard" className="v-more">
        {name} belum aktif · Lihat dashboard <ArrowRight size={17} />
      </Link>
    );
  }
  return (
    <Link href={PRODUCT_URLS[product]} prefetch={false} className="v-more">
      Buka {name} <ArrowRight size={17} />
    </Link>
  );
}
