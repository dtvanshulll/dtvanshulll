import Link from "next/link";
import { Clapperboard, Menu } from "lucide-react";
import { site } from "@/config/site";
import { getSessionUser } from "@/lib/auth";
import { isAdmin } from "@/lib/access";
import { logout } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";

export async function SiteHeader() {
  const user = await getSessionUser();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1536px] items-center gap-6 px-4 md:px-8 lg:px-12">
        <Sheet>
          <SheetTrigger asChild><Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu /></Button></SheetTrigger>
          <SheetContent><SheetTitle>{site.name}</SheetTitle>
            <nav className="mt-6 flex flex-col gap-4">{site.nav.map((n) => <SheetClose asChild key={n.href}><Link href={n.href} className="text-lg">{n.label}</Link></SheetClose>)}</nav>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary"><Clapperboard className="size-6" />{site.name}</Link>
        <nav className="hidden gap-6 text-sm md:flex">{site.nav.map((n) => <Link key={n.href} href={n.href} className="text-muted-foreground transition-colors hover:text-foreground">{n.label}</Link>)}</nav>
        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Account menu" className="rounded-full focus-visible:ring-2 focus-visible:ring-ring"><Avatar><AvatarFallback>{user.name.slice(0, 1)}</AvatarFallback></Avatar></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user.email} · {user.plan}</DropdownMenuLabel><DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/account">Account</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/my-list">My List</Link></DropdownMenuItem>
                {isAdmin(user) && <DropdownMenuItem asChild><Link href="/admin">Admin</Link></DropdownMenuItem>}
                <DropdownMenuSeparator />
                <form action={logout}><DropdownMenuItem asChild><button className="w-full text-left">Sign out</button></DropdownMenuItem></form>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (<><Button variant="ghost" asChild><Link href="/login">Sign in</Link></Button><Button asChild><Link href="/signup">Get started</Link></Button></>)}
        </div>
      </div>
    </header>
  );
}
