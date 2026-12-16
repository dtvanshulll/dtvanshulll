"use client";
import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Action = (prev: unknown, f: FormData) => Promise<{ error: string } | void>;

export function AuthForm({ mode, action, next }: { mode: "login" | "signup"; action: Action; next?: string }) {
  const [state, run, pending] = useActionState(action, undefined);
  const login = mode === "login";
  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader><CardTitle className="text-2xl">{login ? "Welcome back" : "Create your account"}</CardTitle>
        <CardDescription>{login ? "Demo: demo@streamflix.dev or admin@streamflix.dev" : "Free to start. Upgrade anytime."}</CardDescription></CardHeader>
      <CardContent>
        <form action={run} className="space-y-4">
          {next && <input type="hidden" name="next" value={next} />}
          {!login && <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" name="name" required autoComplete="name" /></div>}
          <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required autoComplete="email" /></div>
          {state?.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
          <Button className="w-full" disabled={pending}>{pending ? "Please wait…" : login ? "Sign in" : "Sign up"}</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">{login ? "New here? " : "Have an account? "}
          <Link className="text-primary hover:underline" href={login ? "/signup" : "/login"}>{login ? "Sign up" : "Sign in"}</Link></p>
      </CardContent>
    </Card>
  );
}
