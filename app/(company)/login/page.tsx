import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Masuk Valiyo Kids | Valiyo",
  description: "Masuk ke dashboard keluarga untuk membuka Valiyo Learn dan Discovery.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <section className="v-login v-tint">
      <h1>Masuk Valiyo Kids</h1>
      <p>Gunakan akun Google atau email yang terdaftar.</p>
      <div lang="en">
        <LoginForm />
      </div>
    </section>
  );
}
