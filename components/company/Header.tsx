"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "@/lib/hooks/useAuth";
import { navigation, pillars } from "@/config/company";

export function Header() {
  const path = usePathname();
  const { user, profile } = useAuth();
  const [menu, setMenu] = useState<"mobile" | "services" | null>(null);
  const header = useRef<HTMLElement>(null);
  const serviceButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menu) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenu(null);
      (menu === "mobile" ? menuButton : serviceButton).current?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  function close() {
    setMenu(null);
  }

  return (
    <header ref={header} className="v-header">
      <div className="v-wrap v-bar">
        <Link href="/" onClick={close} aria-label="Valiyo, beranda">
          <Image
            src="/company/logo.png"
            alt="Valiyo"
            width={144}
            height={39}
            unoptimized
            className="v-logo"
          />
        </Link>
        <nav aria-label="Utama" className="v-nav">
          {navigation.map(({ href, label }) =>
            href === "/layanan" ? (
              <div
                className="v-drop"
                key={href}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) close();
                }}
              >
                <button
                  ref={serviceButton}
                  aria-expanded={menu === "services"}
                  aria-controls="v-services"
                  className={path === href || path === "/kids" ? "current" : ""}
                  onClick={() => setMenu(menu === "services" ? null : "services")}
                >
                  {label} <ChevronDown size={15} />
                </button>
                <div id="v-services" hidden={menu !== "services"}>
                  <Link href="/layanan" onClick={close}>
                    Semua layanan <ArrowUpRight size={16} />
                  </Link>
                  {pillars.map(({ id, name }) => (
                    <Link key={id} href={`/layanan#${id}`} onClick={close}>
                      {name}
                    </Link>
                  ))}
                  <Link href="/kids" onClick={close}>
                    Valiyo Kids
                  </Link>
                </div>
              </div>
            ) : (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
        <div className="v-access">
          {profile?.role === "admin" && (
            <Link className="v-admin" href="/admin/access" onClick={close}>
              Admin
            </Link>
          )}
          <Link
            className="v-btn v-account"
            href={user ? "/dashboard" : "/login"}
            prefetch={false}
            onClick={close}
          >
            <UserRound size={17} strokeWidth={1.8} />
            {user ? "Dashboard Kids" : "Masuk Valiyo Kids"}
          </Link>
          <button
            className="v-toggle"
            ref={menuButton}
            aria-expanded={menu === "mobile"}
            aria-controls="v-mobile"
            aria-label={menu === "mobile" ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
          >
            {menu === "mobile" ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav className="v-mobile" id="v-mobile" hidden={menu !== "mobile"} aria-label="Menu seluler">
        {[...navigation, { href: "/kids", label: "Valiyo Kids" }].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={path === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        {profile?.role === "admin" && (
          <Link href="/admin/access" onClick={close}>
            Admin
          </Link>
        )}
      </nav>
    </header>
  );
}
