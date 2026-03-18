import { notFound } from "next/navigation";

import { TitleForm } from "@/components/title-form";
import { getTitleById, toFormValues } from "@/lib/content-store";

export default async function EditTitlePage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getTitleById(id);

  if (!item) {
    notFound();
  }

  return (
    <div className="pb-10">
      <TitleForm itemId={item.id} initialValues={toFormValues(item)} />
    </div>
  );
}
