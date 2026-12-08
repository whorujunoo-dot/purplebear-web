import Redirect from "@/components/Redirect";
import { getAllColumns } from "@/lib/columns";

export const dynamicParams = false;
export function generateStaticParams() {
  const cols = getAllColumns();
  return cols.length ? cols.map((c) => ({ slug: c.slug })) : [{ slug: "_empty" }];
}
export default async function OldColumn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Redirect to={`/ko/columns/${slug}/`} />;
}
