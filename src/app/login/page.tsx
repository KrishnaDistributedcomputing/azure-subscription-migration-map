import { AuthForm } from "@/components/auth-form";
import { hasDatabase } from "@/lib/supabase";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  return <AuthForm configured={hasDatabase()} next={next} initialError={error ? "The authentication link is invalid or expired. Sign in or request a new link." : ""} />;
}
