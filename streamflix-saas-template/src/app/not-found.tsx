import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return <div className="px-4 py-32 text-center space-y-4"><h1 className="text-4xl font-bold">Not found</h1><p className="text-muted-foreground">That page doesn’t exist.</p><Button asChild><Link href="/browse">Back to browse</Link></Button></div>;
}
