import { DOSAGE_FORMS } from "@/content/site";
import { FormIcon } from "./FormIcon";

export function DosageForms({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-3 gap-x-4 gap-y-9 sm:grid-cols-5 lg:grid-cols-9 ${className}`}>
      {DOSAGE_FORMS.map((f) => (
        <li key={f.id}>
          <FormIcon form={f.id} className="-ml-1 size-13" />
          <span className="mt-3 block leading-snug">{f.label}</span>
        </li>
      ))}
    </ul>
  );
}
