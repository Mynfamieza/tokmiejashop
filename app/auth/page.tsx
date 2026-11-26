"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Mode = "signin" | "signup";
type Status = "idle" | "loading" | "error" | "success";
type FieldErrors = { name?: string; email?: string; password?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(mode: Mode, name: string, email: string, password: string) {
  const errors: FieldErrors = {};

  if (mode === "signup") {
    if (!name.trim()) errors.name = "Sila masukkan nama.";
  }

  if (!email.trim()) errors.email = "Sila masukkan emel.";
  else if (!EMAIL_PATTERN.test(email.trim()))
    errors.email = "Format emel tidak sah.";

  if (!password) errors.password = "Sila masukkan kata laluan.";
  else if (password.length < 6)
    errors.password = "Kata laluan sekurang-kurangnya 6 aksara.";

  return errors;
}

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  function switchMode(next: Mode) {
    setMode(next);
    setFieldErrors({});
    setStatus("idle");
    setMessage(null);
    setPassword("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const errors = validate(mode, name, trimmedEmail, password);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("idle");
      setMessage(null);
      return;
    }

    if (!isSupabaseConfigured) {
      setStatus("error");
      setMessage(
        "Supabase belum dikonfigurasi. Tetapkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY dalam .env.local.",
      );
      return;
    }

    setStatus("loading");
    setMessage(null);

    try {
      const supabase = createClient();

      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setStatus("error");
          setMessage(`Log masuk gagal: ${error.message}`);
          return;
        }

        setStatus("success");
        setPassword("");
        router.push("/");
        router.refresh();
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: `${window.location.origin}/auth?pengesahan=berjaya`,
        },
      });
      if (error) {
        setStatus("error");
        setMessage(`Pendaftaran gagal: ${error.message}`);
        return;
      }

      if (data.session) {
        setStatus("success");
        setPassword("");
        router.push("/");
        router.refresh();
        return;
      }

      setStatus("success");
      setPassword("");
      setMessage(
        "Akaun berjaya didaftarkan. Sila semak emel anda untuk mengesahkan pendaftaran.",
      );
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ralat tidak dijangka semasa proses pendaftaran.",
      );
    }
  }

  const isLoading = status === "loading";
  const isSignin = mode === "signin";

  return (
    <main className="flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12 sm:py-16">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <span className="font-display text-2xl font-bold tracking-tight text-brand-700">
              TokMieja
              <span className="text-mango-500"> Shop</span>
            </span>
          </Link>
          <h1 className="mt-4 text-2xl font-semibold text-cocoa-900 sm:text-3xl">
            {isSignin ? "Log masuk" : "Daftar akaun"}
          </h1>
          <p className="mt-2 text-sm text-cocoa-500">
            {isSignin
              ? "Selamat kembali. Log masuk untuk teruskan."
              : "Buat akaun untuk pesanan yang lebih pantas."}
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-full border border-cocoa-900/8 bg-peach-100/80 p-1">
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              isSignin
                ? "bg-white text-brand-700 shadow-soft"
                : "text-cocoa-600 hover:text-cocoa-900"
            }`}
          >
            Log masuk
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              !isSignin
                ? "bg-white text-brand-700 shadow-soft"
                : "text-cocoa-600 hover:text-cocoa-900"
            }`}
          >
            Daftar akaun
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 rounded-[2rem] border border-cocoa-900/6 bg-white p-6 shadow-card sm:p-8"
        >
          {mode === "signup" ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Nama</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Nama anda"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                disabled={isLoading}
              />
              <FieldError>{fieldErrors.name}</FieldError>
            </div>
          ) : null}

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Emel</Label>
            <Input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="anda@contoh.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              disabled={isLoading}
            />
            <FieldError>{fieldErrors.email}</FieldError>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Kata laluan</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isSignin ? "current-password" : "new-password"}
                placeholder="Sekurang-kurangnya 6 aksara"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(fieldErrors.password)}
                disabled={isLoading}
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={
                  showPassword
                    ? "Sembunyikan kata laluan"
                    : "Tunjukkan kata laluan"
                }
                tabIndex={-1}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center text-cocoa-500 transition hover:text-cocoa-800"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
            <FieldError>{fieldErrors.password}</FieldError>
          </div>

          {status === "error" && message ? (
            <p
              role="alert"
              className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800"
            >
              {message}
            </p>
          ) : null}

          {status === "success" && message ? (
            <p
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
            >
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-3 text-sm font-bold text-cream-50 shadow-button transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Memproses...
              </>
            ) : isSignin ? (
              "Log masuk"
            ) : (
              "Daftar akaun"
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-cocoa-500">
          <Link href="/" className="font-bold text-brand-700 hover:underline">
            Kembali ke kedai
          </Link>
        </p>
      </div>
    </main>
  );
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-sm font-bold text-cocoa-700"
    >
      {children}
    </label>
  );
}

function Input({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`rounded-xl border border-cocoa-900/15 bg-white px-4 py-2.5 text-sm text-cocoa-900 placeholder:text-cocoa-300 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:opacity-60 ${className}`}
    />
  );
}

function FieldError({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <p className="text-xs font-medium text-brand-600">{children}</p>;
}

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
      />
    </svg>
  );
}