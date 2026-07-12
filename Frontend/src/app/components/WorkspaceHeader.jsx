import { HiLink, HiPlay } from "react-icons/hi";
import { getAvatarColor, SUPPORTED_LANGUAGES } from "../utils/constants";

export default function WorkspaceHeader({
  selectedLanguage,
  onLanguageChange,
  onCopyLink,
  fullName,
  onLeaveRoom,
}) {
  return (
    <header className="h-14 bg-slate-950 border-b border-slate-800/60 px-4 flex items-center justify-between select-none">
      <div className="flex items-center gap-2">
        <span className="font-bold text-xl tracking-tight text-white">CodeSync</span>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="flex items-center bg-slate-900 border border-slate-800/80 rounded-lg px-2.5 py-1">
          <select
            value={selectedLanguage}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="bg-transparent text-xs text-slate-300 font-bold focus:outline-none cursor-pointer border-0 py-0.5 pr-2"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id} className="bg-slate-950 text-slate-300 font-semibold">
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={onCopyLink}
          title="Copy invite link"
          className="h-8 px-3 rounded-lg bg-slate-900 border border-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <HiLink size={14} /> Share Link
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 border-r border-slate-800 pr-3">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs shadow-inner ${getAvatarColor(fullName)}`}>
            {fullName.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs font-semibold text-slate-300 max-w-[100px] truncate">{fullName}</span>
        </div>
        <button
          onClick={onLeaveRoom}
          className="h-8 px-3 rounded-lg bg-slate-900 border border-slate-800 hover:bg-rose-950/40 hover:border-rose-900/30 hover:text-rose-400 text-slate-400 font-semibold text-xs transition-all cursor-pointer"
        >
          Leave Room
        </button>
      </div>
    </header>
  );
}
