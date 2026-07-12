import { useEffect, useMemo, useRef } from "react";
import { MonacoBinding } from "y-monaco";
import { SocketIOProvider } from "y-socket.io";
import { getAvatarProfile } from "../utils/constants";

export function useWorkspaceSync({
  step,
  roomId,
  editor,
  ydoc,
  selectedLanguage,
  setSelectedLanguage,
  fullName,
  email,
  setUsers,
}) {
  const settingsMap = useMemo(() => ydoc.getMap("settings"), [ydoc]);
  const decorationIdsRef = useRef([]);
  const providerRef = useRef(null);

  // Synchronize language from remote peers
  useEffect(() => {
    const onSettingsChange = () => {
      const lang = settingsMap.get("language");
      if (lang) {
        setSelectedLanguage((currentLang) => (lang === currentLang ? currentLang : lang));
      }
    };
    settingsMap.observe(onSettingsChange);
    return () => settingsMap.unobserve(onSettingsChange);
  }, [settingsMap, setSelectedLanguage]);

  useEffect(() => {
    if (step !== "workspace" || !roomId || !editor) return;

    const editorModel = editor.getModel();
    if (!editorModel) return;
    editorModel.setEOL(0);

    const provider = new SocketIOProvider("/", roomId, ydoc, { autoConnect: true });
    providerRef.current = provider;
    const avatarProfile = getAvatarProfile(fullName);
    
    provider.awareness.setLocalState({
      user: {
        name: fullName,
        email,
        username: fullName,
        color: avatarProfile.hex,
        decorationClass: avatarProfile.decorationClass,
      },
    });

    const onAwarenessChange = () => {
      const states = Array.from(provider.awareness.getStates().values());
      setUsers(states.filter((s) => s.user?.name).map((s) => s.user));
    };
    provider.awareness.on("change", onAwarenessChange);

    const languageText = ydoc.getText(`monaco-${selectedLanguage}`);
    const lineOwners = ydoc.getMap(`lineOwners-${selectedLanguage}`);
    
    if (editorModel.getValue() !== languageText.toString()) {
      editorModel.setValue(languageText.toString());
    }

    const monacoBinding = new MonacoBinding(languageText, editorModel, new Set([editor]), provider.awareness);
    requestAnimationFrame(() => editor.layout());

    const updateLineDecorations = () => {
      const lineCount = editorModel.getLineCount();
      const decorations = Array.from(lineOwners.entries())
        .map(([lineNumber, owner]) => ({ lineNumber: Number(lineNumber), owner }))
        .filter(({ lineNumber, owner }) => lineNumber >= 1 && lineNumber <= lineCount && owner?.decorationClass)
        .map(({ lineNumber, owner }) => ({
          range: {
            startLineNumber: lineNumber,
            startColumn: 1,
            endLineNumber: lineNumber,
            endColumn: 1,
          },
          options: {
            isWholeLine: true,
            className: `line-owner-highlight ${owner.decorationClass}`,
            glyphMarginClassName: `line-owner-glyph ${owner.decorationClass}`,
            linesDecorationsClassName: `line-owner-bar ${owner.decorationClass}`,
            hoverMessage: { value: `Last edited by **${owner.name || "Unknown"}**` },
            glyphMarginHoverMessage: { value: `Last edited by **${owner.name || "Unknown"}**` },
            overviewRuler: {
              color: owner.color,
              position: 4,
            },
          },
        }));

      decorationIdsRef.current = editor.deltaDecorations(decorationIdsRef.current, decorations);
    };

    const markEditedLines = (event) => {
      if (!editor.hasTextFocus()) return;

      const lineCount = editorModel.getLineCount();
      event.changes.forEach((change) => {
        const insertedLineCount = change.text ? change.text.split(/\r\n|\r|\n/).length - 1 : 0;
        const startLine = Math.max(1, change.range.startLineNumber);
        const endLine = Math.min(lineCount, Math.max(change.range.endLineNumber, startLine + insertedLineCount));

        for (let lineNumber = startLine; lineNumber <= endLine; lineNumber += 1) {
          lineOwners.set(String(lineNumber), {
            name: fullName,
            email,
            color: avatarProfile.hex,
            decorationClass: avatarProfile.decorationClass,
            updatedAt: Date.now(),
          });
        }
      });

      Array.from(lineOwners.keys()).forEach((lineNumber) => {
        if (Number(lineNumber) > lineCount) lineOwners.delete(lineNumber);
      });
    };

    const contentSubscription = editorModel.onDidChangeContent(markEditedLines);
    lineOwners.observe(updateLineDecorations);
    updateLineDecorations();

    return () => {
      provider.awareness.setLocalState(null);
      contentSubscription.dispose();
      lineOwners.unobserve(updateLineDecorations);
      decorationIdsRef.current = editor.deltaDecorations(decorationIdsRef.current, []);
      monacoBinding.destroy();
      provider.disconnect();
      if (providerRef.current === provider) providerRef.current = null;
    };
  }, [editor, step, roomId, ydoc, selectedLanguage, fullName, email, setUsers]);

  return { providerRef, settingsMap };
}
