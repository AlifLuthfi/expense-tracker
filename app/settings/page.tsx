export default function SettingsPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Preferences</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Theme</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Use light, dark, or system mode.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Currency</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Indonesia Rupiah (IDR)</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Database</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">SQLite local database</p>
          </div>
        </div>
      </div>
    </main>
  );
}
