import { BarChart3, BrainCircuit, ClipboardList, LogOut, Plus, Search } from "lucide-react";
import { useAuthStore } from "../store/authStore.js";
import { Button } from "./ui.jsx";

const nav = [
  { id: "dashboard", label: "Projects", icon: ClipboardList },
  { id: "new", label: "New", icon: Plus },
  { id: "boardroom", label: "Boardroom", icon: BrainCircuit },
  { id: "memory", label: "Memory", icon: Search },
  { id: "analytics", label: "Analytics", icon: BarChart3 }
];

export function Layout({ view, setView, children }) {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-cloud">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white px-4 py-5 lg:block">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-wide text-marine">AI Venture Studio</p>
          <h1 className="mt-2 text-xl font-black text-ink">Founder OS</h1>
        </div>
        <nav className="grid gap-1">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex h-10 items-center gap-3 rounded-md px-3 text-left text-sm font-semibold transition ${
                  view === item.id ? "bg-ink text-white" : "text-black/65 hover:bg-black/5 hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-5 left-4 right-4">
          <div className="mb-3 rounded-lg border border-line bg-cloud p-3">
            <p className="text-sm font-bold">{user?.name}</p>
            <p className="truncate text-xs text-black/55">{user?.email}</p>
          </div>
          <Button variant="secondary" className="w-full" onClick={logout}>
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between">
          <strong>AI Venture Studio</strong>
          <select className="rounded-md border border-line bg-white px-2 py-1 text-sm" value={view} onChange={(event) => setView(event.target.value)}>
            {nav.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </header>
      <main className="px-4 py-6 lg:ml-64 lg:px-8">{children}</main>
    </div>
  );
}
