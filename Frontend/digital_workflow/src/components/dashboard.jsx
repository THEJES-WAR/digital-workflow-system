export default function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-6 text-slate-100">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Workflow Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Overview of your digital workflows and optimization metrics.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-sm transition hover:border-sky-500 hover:bg-slate-900/80 hover:text-sky-200"
        >
          Log out
        </button>
      </header>

      <main className="grid gap-4 md:grid-cols-3">
        <section className="col-span-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
          <h2 className="text-sm font-medium text-slate-100">
            Active Workflows
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            This is a placeholder dashboard. You can plug in your actual
            workflow data, charts, and KPIs here.
          </p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
          <h2 className="text-sm font-medium text-slate-100">Quick Stats</h2>
          <ul className="mt-3 space-y-2 text-xs text-slate-300">
            <li className="flex items-center justify-between">
              <span>Active processes</span>
              <span className="font-semibold text-sky-400">8</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Optimization score</span>
              <span className="font-semibold text-emerald-400">92%</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Pending approvals</span>
              <span className="font-semibold text-amber-400">3</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

