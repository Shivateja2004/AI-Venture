import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { useState } from "react";
import { useMutation } from "react-query";
import { api } from "../services/api.js";
import { useAuthStore } from "../store/authStore.js";
import { Button, Field, Input, Panel } from "../components/ui.jsx";

export function AuthPage() {
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({ name: "Founder", email: "founder@example.com", password: "password" });
  const setSession = useAuthStore((state) => state.setSession);
  const mutation = useMutation((payload) => (mode === "register" ? api.register(payload) : api.login(payload)), {
    onSuccess: setSession
  });

  function submit(event) {
    event.preventDefault();
    mutation.mutate(form);
  }

  return (
    <main className="grid min-h-screen bg-cloud lg:grid-cols-[1fr_440px]">
      <section className="flex items-center px-6 py-10 lg:px-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-white">
            <Rocket className="h-6 w-6" />
          </div>
          <h1 className="text-4xl font-black leading-tight text-ink md:text-6xl">AI Venture Studio</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-black/65">
            Turn a raw startup idea into market research, product strategy, architecture, financials, GTM, investor scoring, and pitch materials through a human-approved AI workflow.
          </p>
        </motion.div>
      </section>
      <section className="flex items-center px-4 py-8">
        <Panel className="w-full">
          <div className="mb-5 flex rounded-md border border-line bg-cloud p-1">
            {["register", "login"].map((item) => (
              <button
                key={item}
                onClick={() => setMode(item)}
                className={`h-9 flex-1 rounded px-3 text-sm font-bold capitalize ${mode === item ? "bg-white shadow-sm" : "text-black/55"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <form className="grid gap-4" onSubmit={submit}>
            {mode === "register" ? (
              <Field label="Name">
                <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </Field>
            ) : null}
            <Field label="Email">
              <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </Field>
            <Field label="Password">
              <Input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            </Field>
            {mutation.error ? <p className="rounded-md bg-flame/10 p-3 text-sm font-semibold text-flame">{mutation.error.message}</p> : null}
            <Button loading={mutation.isLoading} type="submit">
              {mode === "register" ? "Create workspace" : "Enter workspace"}
            </Button>
          </form>
        </Panel>
      </section>
    </main>
  );
}
