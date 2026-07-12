import React, { useState } from "react";
import { HiArrowRight, HiLogin, HiArrowLeft } from "react-icons/hi";
import { v4 as uuidv4 } from "uuid";

export default function RoomForm({ onSubmit, onBack, inviteRoomId = "" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const isInviteLink = Boolean(inviteRoomId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    let selectedRoomId = inviteRoomId;
    if (isInviteLink) {
      // Validate UUID v4 format with "room-" prefix
      const roomRegex = /^room-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (!roomRegex.test(selectedRoomId)) {
        alert("Invalid Room ID format. Please check your invite link.");
        return;
      }
    } else {
      selectedRoomId = `room-${uuidv4()}`;
    }

    onSubmit({ name, email, roomId: selectedRoomId });
  };

  return (
    <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300">
      {/* Background glow effects */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back button */}
      <button 
        type="button" 
        onClick={onBack}
        className="absolute top-4 left-4 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer border-0 bg-transparent"
      >
        <HiArrowLeft size={13} /> Back
      </button>

      <div className="text-center mt-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          {isInviteLink ? "Join Shared Room" : "Create Workspace"}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1.5">
          {isInviteLink ? "Enter your details to join this shared workspace." : "Enter your details to start a new collaborative room."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Full Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/80 focus:ring-1 focus:ring-violet-500/30 transition-all text-sm"
          />
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
          <input
            type="email"
            required
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/80 focus:ring-1 focus:ring-violet-500/30 transition-all text-sm"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-violet-600/25 hover:shadow-violet-600/35 transition-all cursor-pointer flex items-center justify-center gap-2 border-0 active:scale-[0.98]"
        >
          {isInviteLink ? <><HiLogin size={15} /> Join Shared Room</> : <><HiArrowRight size={15} /> Create Room &amp; Code</>}
        </button>
      </form>
    </div>
  );
}
