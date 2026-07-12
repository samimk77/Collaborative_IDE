import { useState, useEffect } from "react";
import * as Y from "yjs";

const SESSION_STORAGE_KEY = "codesync-session";

const getRoomIdFromPath = () => {
  const match = window.location.pathname.match(/^\/room\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : "";
};

const createRoomDocument = () => new Y.Doc();

export function useSession(globalSocket) {
  const [step, setStep] = useState("landing");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState("");
  const [inviteRoomId, setInviteRoomId] = useState("");

  const [users, setUsers] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [ydoc, setYdoc] = useState(createRoomDocument);

  // Invite link sync
  useEffect(() => {
    const roomFromUrl = getRoomIdFromPath();
    if (!roomFromUrl) return;

    setInviteRoomId(roomFromUrl);
    setRoomId(roomFromUrl);
    setStep("join-form");
  }, []);

  // Session restore
  useEffect(() => {
    const roomFromUrl = getRoomIdFromPath();

    try {
      const savedSession = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) || "null");
      if (!savedSession?.name || !savedSession?.email || !savedSession?.roomId) return;
      if (roomFromUrl && savedSession.roomId !== roomFromUrl) return;

      setFullName(savedSession.name);
      setEmail(savedSession.email);
      setRoomId(savedSession.roomId);
      setInviteRoomId("");
      if (savedSession.selectedLanguage) setSelectedLanguage(savedSession.selectedLanguage);
      setStep("workspace");
    } catch {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, []);

  // Socket lobby sync
  useEffect(() => {
    if (step !== "workspace" || !globalSocket || !fullName || !email || !roomId) return;
    globalSocket.emit("user:join-lobby", { name: fullName, email, roomId });
  }, [step, globalSocket, fullName, email, roomId]);

  // Session persist
  useEffect(() => {
    if (step !== "workspace" || !fullName || !email || !roomId) return;
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
      name: fullName,
      email,
      roomId,
      selectedLanguage,
    }));
  }, [step, fullName, email, roomId, selectedLanguage]);

  const resetRoomDocument = () => {
    ydoc.destroy();
    setYdoc(createRoomDocument());
  };

  const handleJoinSubmit = ({ name, email, roomId }) => {
    resetRoomDocument();
    setUsers([]);
    setFullName(name);
    setEmail(email);
    setRoomId(roomId);
    setInviteRoomId("");
    window.history.pushState({}, "", `/room/${encodeURIComponent(roomId)}`);
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
      name,
      email,
      roomId,
      selectedLanguage,
    }));
    setStep("workspace");
  };

  const handleLeaveRoom = (providerRef) => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    if (providerRef?.current) {
      providerRef.current.awareness.setLocalState(null);
      providerRef.current.disconnect();
      providerRef.current = null;
    }
    resetRoomDocument();
    if (globalSocket) globalSocket.emit("user:leave-lobby");
    setUsers([]);
    setStep("landing");
    setRoomId("");
    setInviteRoomId("");
    setFullName("");
    setEmail("");
    window.history.pushState({}, "", "/");
  };

  return {
    step,
    setStep,
    fullName,
    email,
    roomId,
    setRoomId,
    inviteRoomId,
    setInviteRoomId,
    users,
    setUsers,
    selectedLanguage,
    setSelectedLanguage,
    ydoc,
    handleJoinSubmit,
    handleLeaveRoom,
  };
}
