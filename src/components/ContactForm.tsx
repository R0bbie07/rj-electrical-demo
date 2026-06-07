import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Arrow, Check } from "./Icons";

const services = [
  "Installation",
  "Rewiring",
  "Fuse Board Upgrade",
  "EV Charger Installation",
  "Landlord Certificate",
  "Something else",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const n = { ...e };
      delete n[k];
      return n;
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!form.phone.trim()) er.phone = "We need a number to call you back";
    else if (!/^[0-9+()\s-]{7,}$/.test(form.phone)) er.phone = "Enter a valid number";
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      er.email = "Enter a valid email";
    setErrors(er);
    if (Object.keys(er).length) return;
    // Demo site: confirm locally so it screenshots well.
    setSent(true);
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card flex flex-col items-center p-8 text-center"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-volt text-black">
            <Check width={28} height={28} />
          </span>
          <h3 className="mt-5 text-xl font-bold">Thanks, {form.name.split(" ")[0]}!</h3>
          <p className="mt-2 text-steel">
            Your request is in. We’ll call you back within the hour during working
            hours to arrange your free quote.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-6 sm:p-8"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="cf-name">
                Your name
              </label>
              <input
                id="cf-name"
                className="di"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Jane Doe"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="cf-phone">
                Phone number
              </label>
              <input
                id="cf-phone"
                className="di"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="07123 456789"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="cf-email">
                Email <span className="font-normal text-steel">(optional)</span>
              </label>
              <input
                id="cf-email"
                type="email"
                className="di"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="you@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="cf-service">
                Service needed
              </label>
              <select
                id="cf-service"
                className="di"
                value={form.service}
                onChange={(e) => set("service", e.target.value)}
              >
                <option value="">Choose…</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="cf-msg">
              Tell us about the job <span className="font-normal text-steel">(optional)</span>
            </label>
            <textarea
              id="cf-msg"
              className="di min-h-28 resize-y"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="e.g. I need an EV charger installed on the front of the house…"
            />
          </div>
          <button type="submit" className="btn-volt mt-5 w-full">
            Get my free quote <Arrow width={18} height={18} />
          </button>
          <p className="mt-3 text-center text-xs text-steel">
            No obligation · Free quotes · We reply within the hour
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
