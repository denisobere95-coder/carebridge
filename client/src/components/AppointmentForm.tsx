import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEPARTMENTS, DOCTORS, TIME_SLOTS } from "@/data/content";
import { trpc } from "@/lib/trpc";
import { CalendarCheck2, CheckCircle2, Loader2, PhoneCall } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

const selectCls =
  "flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25";

function todayPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function AppointmentForm() {
  const [departmentId, setDepartmentId] = useState(DEPARTMENTS[0].id);
  const [doctor, setDoctor] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const [summary, setSummary] = useState<string>("");
  const [busy, setBusy] = useState(false);

  const doctorsForDept = useMemo(
    () => DOCTORS.filter((d) => d.departmentId === departmentId),
    [departmentId]
  );
  const departmentName = DEPARTMENTS.find((d) => d.id === departmentId)?.name ?? "";

  const create = trpc.appointments.create.useMutation({
    onSuccess: (data, variables) => {
      setReference(data.reference);
      setSummary(
        `${variables.patientName} · ${DEPARTMENTS.find((d) => d.id === variables.department)?.name ?? variables.department} · ${formatDate(variables.preferredDate)} · ${variables.timeSlot}`
      );
    },
    onError: (err) => toast.error(err.message || "We couldn't save your request. Please call us and we'll book you in."),
  });

  function formatDate(iso: string) {
    const d = new Date(`${iso}T12:00:00`);
    return Number.isNaN(d.getTime())
      ? iso
      : d.toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      patientName: String(fd.get("patientName") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      department: departmentName,
      doctor,
      preferredDate: String(fd.get("preferredDate") ?? ""),
      timeSlot: String(fd.get("timeSlot") ?? ""),
      reason: String(fd.get("reason") ?? "").trim(),
    };
    if (payload.patientName.length < 2) return toast.error("Please tell us the patient's full name.");
    if (payload.phone.length < 7) return toast.error("Please add a phone number we can reach you on.");
    if (!payload.preferredDate) return toast.error("Please choose a preferred date.");
    setBusy(true);
    try {
      await create.mutateAsync(payload);
    } finally {
      setBusy(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-3xl border border-teal-200 bg-gradient-to-b from-teal-50 to-white p-6 text-center sm:p-10" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-600/25">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="font-display mt-5 text-2xl font-semibold text-slate-900">Asante! You're booked in.</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          We've received your appointment request and saved it. Our team will call you shortly to confirm. Please keep
          your reference number handy:
        </p>
        <p className="mt-4 inline-block rounded-2xl border-2 border-dashed border-teal-300 bg-white px-6 py-3 font-mono text-xl font-bold tracking-widest text-teal-800">
          {reference}
        </p>
        <p className="mt-4 text-sm font-medium text-slate-700">{summary}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="rounded-full"
            onClick={() => {
              setReference(null);
              setDoctor("");
            }}
          >
            Book another visit
          </Button>
          <Button type="button" className="rounded-full bg-[#0b5ed7] hover:bg-[#0a54c2]" onClick={() => window.print()}>
            Print confirmation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0b5ed7] to-[#14b8a6] text-white">
          <CalendarCheck2 className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-900">Request an appointment</h3>
          <p className="text-sm text-slate-500">Takes under a minute. We confirm every booking by phone.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="patientName">Patient full name *</Label>
          <Input id="patientName" name="patientName" required placeholder="e.g. Amina Njeri" autoComplete="name" className="h-11 rounded-xl" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="phone">Phone number *</Label>
          <Input id="phone" name="phone" required type="tel" placeholder="+254 7XX XXX XXX" autoComplete="tel" className="h-11 rounded-xl" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="email">Email (optional)</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" className="h-11 rounded-xl" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="department">Department *</Label>
          <select
            id="department"
            className={selectCls}
            value={departmentId}
            onChange={(e) => {
              setDepartmentId(e.target.value);
              setDoctor("");
            }}
          >
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="doctor">Preferred doctor (optional)</Label>
          <select id="doctor" className={selectCls} value={doctor} onChange={(e) => setDoctor(e.target.value)}>
            <option value="">No preference</option>
            {doctorsForDept.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name} — {d.specialty}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="preferredDate">Preferred date *</Label>
          <Input id="preferredDate" name="preferredDate" required type="date" min={todayPlus(0)} defaultValue={todayPlus(1)} className="h-11 rounded-xl" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="timeSlot">Preferred time *</Label>
          <select id="timeSlot" name="timeSlot" required defaultValue={TIME_SLOTS[1]} className={selectCls}>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="reason">Reason for visit (optional)</Label>
          <textarea
            id="reason"
            name="reason"
            rows={3}
            placeholder="Briefly describe your symptoms or what you need help with…"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={busy}
        className="mt-6 h-12 w-full rounded-full bg-gradient-to-r from-[#0b5ed7] to-[#0d9488] text-base font-semibold shadow-lg shadow-teal-700/20 hover:opacity-95"
      >
        {busy ? <Loader2 className="animate-spin" /> : <CalendarCheck2 className="size-5" />}
        {busy ? "Saving your request…" : "Book appointment"}
      </Button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
        <PhoneCall className="size-3.5" /> Prefer to talk? Call reception on +254 20 555 0142
      </p>
    </form>
  );
}
