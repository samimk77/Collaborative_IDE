import { getAvatarColor } from "../utils/constants";

export default function UsersSidebar({ users }) {
  return (
    <aside className="w-[260px] bg-slate-950 border-r border-slate-800/60 flex flex-col justify-between select-none">
      {/* User list */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active in Room</span>
          <span className="text-[10px] bg-emerald-950/80 text-emerald-400 border border-emerald-900/30 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {users.length}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {users.map((user, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 p-2 hover:bg-slate-900/60 rounded-xl transition-all border border-transparent hover:border-slate-800/40"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative shadow-md ${getAvatarColor(user.name)}`}>
                {user.name ? user.name.charAt(0).toUpperCase() : "?"}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white truncate">{user.name || user.username}</div>
                <div className="text-[10px] text-slate-500 truncate mt-0.5">{user.email || "collaborator"}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
