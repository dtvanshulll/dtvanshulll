import { signup } from "@/app/actions";
import { AuthForm } from "@/components/auth-form";
export const metadata = { title: "Sign up" };
export default function Page() { return <div className="px-4 py-20"><AuthForm mode="signup" action={signup} /></div>; }
