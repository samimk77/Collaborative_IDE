export const USER_COLORS = [
  { className: "bg-violet-600 text-violet-100", hex: "#7c3aed", decorationClass: "line-owner-violet" },
  { className: "bg-emerald-600 text-emerald-100", hex: "#059669", decorationClass: "line-owner-emerald" },
  { className: "bg-indigo-600 text-indigo-100", hex: "#4f46e5", decorationClass: "line-owner-indigo" },
  { className: "bg-amber-600 text-amber-100", hex: "#d97706", decorationClass: "line-owner-amber" },
  { className: "bg-pink-600 text-pink-100", hex: "#db2777", decorationClass: "line-owner-pink" },
  { className: "bg-cyan-600 text-cyan-100", hex: "#0891b2", decorationClass: "line-owner-cyan" },
  { className: "bg-rose-600 text-rose-100", hex: "#e11d48", decorationClass: "line-owner-rose" },
  { className: "bg-sky-600 text-sky-100", hex: "#0284c7", decorationClass: "line-owner-sky" },
  { className: "bg-teal-600 text-teal-100", hex: "#0d9488", decorationClass: "line-owner-teal" },
  { className: "bg-lime-600 text-lime-100", hex: "#65a30d", decorationClass: "line-owner-lime" },
  { className: "bg-orange-600 text-orange-100", hex: "#ea580c", decorationClass: "line-owner-orange" },
  { className: "bg-fuchsia-600 text-fuchsia-100", hex: "#c026d3", decorationClass: "line-owner-fuchsia" },
  { className: "bg-purple-600 text-purple-100", hex: "#9333ea", decorationClass: "line-owner-purple" },
  { className: "bg-blue-600 text-blue-100", hex: "#2563eb", decorationClass: "line-owner-blue" },
  { className: "bg-red-600 text-red-100", hex: "#dc2626", decorationClass: "line-owner-red" },
  { className: "bg-green-600 text-green-100", hex: "#16a34a", decorationClass: "line-owner-green" },
  { className: "bg-yellow-600 text-yellow-100", hex: "#ca8a04", decorationClass: "line-owner-yellow" },
  { className: "bg-slate-600 text-slate-100", hex: "#475569", decorationClass: "line-owner-slate" }
];

export const getAvatarProfile = (name = "") => {
  let hash = 5381;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 33) ^ name.charCodeAt(i);
  }
  return USER_COLORS[Math.abs(hash) % USER_COLORS.length];
};

export const getAvatarColor = (name = "") => {
  return getAvatarProfile(name).className;
};

export const SUPPORTED_LANGUAGES = [
  { id: "javascript", name: "JavaScript", extension: "js"  },
  { id: "python",     name: "Python",     extension: "py" },
  { id: "java",       name: "Java",       extension: "java" },
  { id: "cpp",        name: "C++",        extension: "cpp" },
  { id: "c",          name: "C",          extension: "c" }
];
