export default function LandingPage({ onStart }) {
  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-violet-600/30 selection:text-white overflow-hidden">
      <header className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-b border-slate-900/60 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Code Sync
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-10 flex items-center justify-center">
        <div className="flex flex-col gap-6 text-center items-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Code Together. <br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Build Faster.
            </span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed">
            A real-time collaborative coding workspace where teams can write, edit, debug, and build software together. Fully synced, with support for local saving.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onStart}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-violet-600/20 hover:shadow-violet-600/30 transition-all transform hover:-translate-y-0.5 cursor-pointer border-0 active:scale-[0.98]"
            >
              Start Coding Now 
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
