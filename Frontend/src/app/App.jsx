import "./App.css";
import { useState, useEffect } from "react";
import { io } from "socket.io-client";

import RoomForm from "./components/RoomForm";
import LandingPage from "./components/LandingPage";
import WorkspaceHeader from "./components/WorkspaceHeader";
import UsersSidebar from "./components/UsersSidebar";
import CodePanel from "./components/CodePanel";

import { useSession } from "./hooks/useSession";
import { useWorkspaceSync } from "./hooks/useWorkspaceSync";

const getRoomUrl = (roomId) => `${window.location.origin}/room/${encodeURIComponent(roomId)}`;

function App() {
  const [globalSocket, setGlobalSocket] = useState(null);
  const [editor, setEditor] = useState(null);

  // Initialize global socket
  useEffect(() => {
    const socket = io("/");
    setGlobalSocket(socket);
    return () => { socket.disconnect(); };
  }, []);

  // Use custom hooks for business logic
  const {
    step,
    setStep,
    fullName,
    email,
    roomId,
    inviteRoomId,
    setInviteRoomId,
    setRoomId,
    users,
    setUsers,
    selectedLanguage,
    setSelectedLanguage,
    ydoc,
    handleJoinSubmit,
    handleLeaveRoom,
  } = useSession(globalSocket);



  const { providerRef, settingsMap } = useWorkspaceSync({
    step,
    roomId,
    editor,
    ydoc,
    selectedLanguage,
    setSelectedLanguage,
    fullName,
    email,
    setUsers,
  });

  // Simple view handlers
  const handleMount = (editorInstance, monaco) => {
    setEditor(editorInstance);
    const model = editorInstance.getModel();
    if (model) model.setEOL(monaco ? monaco.editor.EndOfLineSequence.LF : 0);
    editorInstance.layout();
    document.fonts?.ready.then(() => {
      monaco?.editor?.remeasureFonts();
      editorInstance.layout();
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getRoomUrl(roomId));
    alert("Invite link copied to clipboard! Share it with your peers to collaborate.");
  };

  const handleLanguageChange = (newLang) => {
    setSelectedLanguage(newLang);
    settingsMap.set("language", newLang);
  };

  // View Assembly
  if (step === "landing") {
    return <LandingPage onStart={() => setStep("join-form")} />;
  }

  if (step === "join-form") {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <RoomForm
          inviteRoomId={inviteRoomId}
          onSubmit={handleJoinSubmit}
          onBack={() => {
            setInviteRoomId("");
            setRoomId("");
            window.history.pushState({}, "", "/");
            setStep("landing");
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-[#070b13] text-slate-100 flex flex-col font-sans overflow-hidden">
      <WorkspaceHeader
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
        onCopyLink={handleCopyLink}
        fullName={fullName}
        onLeaveRoom={() => handleLeaveRoom(providerRef)}
      />
      <div className="flex-1 flex overflow-hidden">
        <UsersSidebar users={users} />
        <CodePanel
          selectedLanguage={selectedLanguage}
          onMount={handleMount}
        />
      </div>
    </div>
  );
}

export default App;
