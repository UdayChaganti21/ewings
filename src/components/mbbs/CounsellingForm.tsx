import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { leadSchema } from "@/lib/lead-schema";
import { formCountries } from "./data";

function Radio({ name, value, checked, onChange, disabled }: { name: string; value: string; checked: boolean; onChange: (v: string) => void; disabled?: boolean }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${checked ? "border-brand bg-brand/10 font-medium" : "border-border"} ${disabled ? "cursor-not-allowed opacity-40" : ""}`}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange(value)} className="accent-[var(--brand)]" />
      {value}
    </label>
  );
}

export function CounsellingForm({ onDone }: { onDone?: () => void }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [score, setScore] = useState("");
  const [who, setWho] = useState("");
  const [edu, setEdu] = useState("");
  const [stream, setStream] = useState("");
  const [qualified, setQualified] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = leadSchema.safeParse({
      student_name: name,
      mobile,
      neet_score: score === "" ? null : Number(score),
      applicant_type: who || undefined,
      education: edu || undefined,
      stream: edu === "Intermediate" && stream ? stream : null,
      neet_qualified: qualified || undefined,
      preferred_countries: picked,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setBusy(true);
    try {
      const { error: dbError } = await supabase.from("counselling_leads").insert(parsed.data);
      if (dbError) {
        console.error("[CounsellingForm] Supabase insert failed", dbError);
        setError("Could not submit right now. Please try again.");
        return;
      }
    } catch (submitError) {
      console.error("[CounsellingForm] Could not submit counselling lead", submitError);
      setError("Could not submit right now. Please try again.");
      return;
    } finally {
      setBusy(false);
    }
    setSent(true);
    toast.success("Thank you! Our counselor will call you shortly.");
    onDone?.();
  }

  if (sent) {
    return (
      <div className="py-10 text-center">
        <div className="text-5xl">✅</div>
        <h3 className="mt-4 text-2xl font-bold text-navy-deep">Thank you, {name}!</h3>
        <p className="mt-2 text-muted-foreground">Your details are received. Our counselor will contact you on {mobile}.</p>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-hidden focus:border-brand";
  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div className="grid gap-3 sm:grid-cols-3">
        <input aria-label="Student Name" placeholder="Student Name" className={input} value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
        <input aria-label="Mobile Number" type="tel" placeholder="Mobile Number" className={input} value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} />
        <input aria-label="NEET Score" type="number" placeholder="NEET Score" className={input} value={score} onChange={(e) => setScore(e.target.value)} min={0} max={720} />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">I am a *</legend>
        <div className="flex flex-wrap gap-2">{["Parent", "Student"].map((v) => <Radio key={v} name="who" value={v} checked={who === v} onChange={setWho} />)}</div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Education *</legend>
        <div className="flex flex-wrap gap-2">{["Intermediate", "Graduate", "10th Class or below"].map((v) => <Radio key={v} name="edu" value={v} checked={edu === v} onChange={setEdu} />)}</div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Intermediate stream</legend>
        <div className="flex flex-wrap gap-2">{["BiPC", "MPC", "MBiPC", "Others"].map((v) => <Radio key={v} name="stream" value={v} checked={stream === v} onChange={setStream} disabled={edu !== "Intermediate"} />)}</div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Qualified in NEET? *</legend>
        <div className="flex flex-wrap gap-2">{["Yes", "No"].map((v) => <Radio key={v} name="q" value={v} checked={qualified === v} onChange={setQualified} />)}</div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Preferred countries *</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {formCountries.map((c) => {
            const on = picked.includes(c);
            return (
              <label key={c} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${on ? "border-brand bg-brand/10 font-medium" : "border-border"}`}>
                <input type="checkbox" checked={on} onChange={() => setPicked(on ? picked.filter((x) => x !== c) : [...picked, c])} className="accent-[var(--brand)]" />
                {c}
              </label>
            );
          })}
        </div>
      </fieldset>
      {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-xl bg-brand py-4 text-lg font-semibold text-brand-foreground transition hover:opacity-90 disabled:opacity-60">
        {busy ? "Submitting…" : "Get Free Counselling"}
      </button>
    </form>
  );
}
