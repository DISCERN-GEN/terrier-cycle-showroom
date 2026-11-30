import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";

export type Field = { name: string; label: string; required?: boolean; type?: "text" | "email" | "tel" | "textarea" | "select"; options?: string[] };

export const PROVINCES = ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "Northern Cape", "North West", "Western Cape"];

/** Validates, then opens WhatsApp with the details. Nothing is stored on the site. */
export function HandoffForm({ fields, intro, submitLabel }: { fields: Field[]; intro: string; submitLabel: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) errs[f.name] = `${f.label} is required`;
      else if (v.length > 1000) errs[f.name] = "Too long (max 1000 characters)";
      else if (v && f.type === "email" && !z.string().email().safeParse(v).success) errs[f.name] = "Enter a valid email";
      else if (v && f.type === "tel" && !/^[+\d][\d\s()-]{6,19}$/.test(v)) errs[f.name] = "Enter a valid phone number";
    }
    if (!consent) errs["consent"] = "Please confirm you agree to be contacted";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const lines = fields.filter((f) => values[f.name]?.trim()).map((f) => `${f.label}: ${values[f.name]?.trim() ?? ""}`);
    window.open(waLink(`${intro}\n\n${lines.join("\n")}`), "_blank", "noopener,noreferrer");
  }

  const cls = "mt-3 min-h-12 w-full rounded-sm border border-input bg-card/50 px-4 py-3 outline-hidden transition-colors focus:border-primary";
  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
          <label htmlFor={f.name} className="text-sm font-semibold">{f.label}{f.required ? " *" : " (optional)"}</label>
          {f.type === "textarea" ? (
            <textarea id={f.name} rows={4} className={cls} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} aria-invalid={!!errors[f.name]} />
          ) : f.type === "select" ? (
            <select id={f.name} className={cls} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} aria-invalid={!!errors[f.name]}>
              <option value="">Select…</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input id={f.name} type={f.type ?? "text"} className={cls} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} aria-invalid={!!errors[f.name]} />
          )}
          {errors[f.name] && <p className="mt-1 text-sm text-destructive">{errors[f.name]}</p>}
        </div>
      ))}
      <div className="border-t border-border pt-6 sm:col-span-2">
        <label className="flex gap-3 text-sm">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-primary" />
          <span>I agree that VaVa Voom Cycles may contact me about this enquiry. See our <Link to="/privacy" className="underline">privacy policy</Link>.</span>
        </label>
        {errors["consent"] && <p className="mt-1 text-sm text-destructive">{errors["consent"]}</p>}
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" className="h-auto min-h-12 max-w-full whitespace-normal rounded-sm px-6 py-3 text-sm font-bold"><MessageCircle aria-hidden />{submitLabel}</Button>
        <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted-foreground">This form doesn't send anything by itself: it opens WhatsApp with your details filled in, and you press send there.</p>
      </div>
    </form>
  );
}
