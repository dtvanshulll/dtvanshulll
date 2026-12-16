import Link from "next/link";
import { data } from "@/lib/data";
import { setPublished } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
export const metadata = { title: "Content · Admin" };

export default function Content() {
  const titles = data.listTitles({ includeUnpublished: true });
  return (
    <div className="space-y-6"><h1 className="text-3xl font-bold">Content</h1>
      <Table><TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Type</TableHead><TableHead>Min plan</TableHead><TableHead>Status</TableHead><TableHead /></TableRow></TableHeader>
        <TableBody>{titles.map((t) => (
          <TableRow key={t.id}>
            <TableCell><Link className="hover:underline" href={`/title/${t.slug}`}>{t.name}</Link></TableCell>
            <TableCell className="capitalize">{t.type}</TableCell><TableCell className="capitalize">{t.minPlan}</TableCell>
            <TableCell><Badge variant={t.published ? "default" : "secondary"}>{t.published ? "Published" : "Draft"}</Badge></TableCell>
            <TableCell className="text-right"><form action={setPublished}><input type="hidden" name="titleId" value={t.id} /><input type="hidden" name="published" value={String(!t.published)} /><Button size="sm" variant="outline">{t.published ? "Unpublish" : "Publish"}</Button></form></TableCell>
          </TableRow>))}</TableBody></Table></div>
  );
}
