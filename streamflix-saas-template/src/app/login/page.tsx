import { login } from "@/app/actions";
import { AuthForm } from "@/components/auth-form";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return <div className="px-4 py-20"><AuthForm mode="login" action={login} next={(await searchParams).next} /></div>;
}
