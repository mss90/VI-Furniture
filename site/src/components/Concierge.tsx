import { motion } from "framer-motion";
import { useState } from "react";
import Magnetic from "./Magnetic";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Concierge() {
  const [form, setForm] = useState({ name: "", email: "", location: "", brief: "", budget: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // The brief is a no-op without a backend — open mailto so it still works.
    const subject = encodeURIComponent(`VI Concierge enquiry · ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nLocation: ${form.location}\nBudget: ${form.budget}\n\nBrief:\n${form.brief}`
    );
    // TODO(vi): Replace placeholder email with VI's real concierge inbox.
    window.location.href = `mailto:hello@vi-furniture.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="concierge" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease }}
          className="md:col-span-5"
        >
          <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
            <span className="w-10 h-px bg-gold-300/60" />
            Private Concierge
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] tracking-tight max-w-[12ch]">
            A <span className="gold-text italic">quiet</span> word.
          </h2>
          <p className="mt-8 text-white/60 leading-relaxed font-light max-w-md">
            Reserved for genuine commissions and private viewings. Our concierge reads every enquiry by hand — expect a reply within two working days.
          </p>

          <dl className="mt-12 space-y-4 text-sm">
            <Row k="Atelier" v="Sin El Fil, Beirut" />
            <Row k="Lead time" v="6 – 14 weeks" />
            <Row k="Edition" v="Numbered, limited" />
            <Row k="Aftercare" v="Lifetime, by appointment" />
          </dl>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease, delay: 0.1 }}
          className="md:col-span-7 glass-strong rounded-md p-8 md:p-10"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            <Field label="City" value={form.location} onChange={(v) => setForm({ ...form, location: v })} />
            <Select
              label="Indicative budget"
              value={form.budget}
              onChange={(v) => setForm({ ...form, budget: v })}
              options={[
                "Under $25,000",
                "$25,000 – $75,000",
                "$75,000 – $250,000",
                "Above $250,000",
                "Prefer to discuss",
              ]}
            />
          </div>
          <div className="mt-6">
            <Field
              label="Tell us about the room"
              value={form.brief}
              onChange={(v) => setForm({ ...form, brief: v })}
              area
            />
          </div>

          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/35 max-w-xs">
              By submitting, you consent to a private response from the VI atelier.
            </p>
            <Magnetic strength={0.25}>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-gold-300 text-ink-900 hover:bg-gold-200 transition"
              >
                <span className="text-[12px] tracking-[0.3em] uppercase font-medium">
                  {sent ? "Sent" : "Request Concierge"}
                </span>
                <span className="w-9 h-9 rounded-full bg-ink-900 text-gold-300 grid place-items-center group-hover:translate-x-0.5 transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </Magnetic>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  area,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  area?: boolean;
}) {
  return (
    <label className="block group">
      <span className="text-[10px] tracking-[0.4em] uppercase text-white/40">{label}</span>
      {area ? (
        <textarea
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-gold-300 text-white py-2 text-sm outline-none resize-none transition-colors placeholder:text-white/30"
          placeholder="Architecture, atmosphere, the piece you have in mind…"
        />
      ) : (
        <input
          required={required}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-gold-300 text-white py-2 text-sm outline-none transition-colors"
        />
      )}
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-[10px] tracking-[0.4em] uppercase text-white/40">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-gold-300 text-white py-2 text-sm outline-none transition-colors"
      >
        <option value="" className="bg-ink-800">
          —
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink-800">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-3">
      <dt className="text-[10px] tracking-[0.3em] uppercase text-white/40">{k}</dt>
      <dd className="font-light text-white/85">{v}</dd>
    </div>
  );
}
