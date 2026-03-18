import { TitleForm } from "@/components/title-form";
import { toFormValues } from "@/lib/content-store";

export default function NewTitlePage() {
  return (
    <div className="pb-10">
      <TitleForm initialValues={toFormValues()} />
    </div>
  );
}
