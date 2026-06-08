import { Loader2 } from "lucide-react";

export function Button({ children, variant = "primary", className = "", loading = false, ...props }) {
  const variants = {
    primary: "bg-ink text-white hover:bg-black",
    secondary: "bg-white text-ink border border-line hover:border-ink",
    ghost: "bg-transparent text-ink hover:bg-black/5",
    danger: "bg-flame text-white hover:bg-[#b84f2f]"
  };

  return (
    <button
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  );
}

export function Field({ label, children }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      {children}
    </label>
  );
}

export function Input(props) {
  return (
    <input
      className="h-11 rounded-md border border-line bg-white px-3 text-sm outline-none transition focus:border-ink"
      {...props}
    />
  );
}

export function Textarea(props) {
  return (
    <textarea
      className="min-h-28 rounded-md border border-line bg-white px-3 py-3 text-sm outline-none transition focus:border-ink"
      {...props}
    />
  );
}

export function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-black/5 text-ink",
    pending: "bg-black/5 text-ink",
    running: "bg-marine/10 text-marine",
    completed: "bg-moss/15 text-moss",
    failed: "bg-flame/15 text-flame",
    approved: "bg-moss/15 text-moss",
    awaiting_approval: "bg-[#d79d33]/15 text-[#8a5b00]"
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone] || tones.neutral}`}>{children}</span>;
}

export function Panel({ children, className = "" }) {
  return <section className={`rounded-lg border border-line bg-panel p-5 shadow-soft ${className}`}>{children}</section>;
}

export function EmptyState({ title, text }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-white p-8 text-center">
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-black/60">{text}</p>
    </div>
  );
}
