import { useState, useEffect, useCallback } from "react";
import { apiService } from "../services/api";

export function useChat(initialConversationId = null) {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(initialConversationId);
  const [messages, setMessages] = useState([]);
  const [selectedLevel, setSelectedLevel] = useState(2); // 1: Answer Only, 2: One-Sentence, 3: Detailed
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [error, setError] = useState("");

  const fetchHistory = useCallback(async () => {
    try {
      const data = await apiService.getConversations();
      setConversations(Array.isArray(data?.conversations) ? data.conversations : []);
    } catch {
      // Fallback cleanly if MongoDB is not connected yet
      setConversations([]);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Revoke object URL on cleanup
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const selectFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, WEBP).");
      return;
    }
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setError("");
    setUploadedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const clearFile = () => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    setPreviewUrl(null);
  };

  const startNewChat = () => {
    setActiveConversationId(null);
    setMessages([]);
    clearFile();
    setError("");
  };

  const loadConversation = async (id) => {
    if (!id) return startNewChat();
    setLoading(true);
    setError("");
    try {
      const data = await apiService.getConversationById(id);
      setActiveConversationId(id);
      setMessages(data?.conversation?.messages || []);
    } catch (err) {
      setError(err.message || "Unable to load conversation.");
    } finally {
      setLoading(false);
    }
  };

  const removeConversation = async (id) => {
    try {
      await apiService.deleteConversation(id);
      setConversations((prev) => prev.filter((item) => item._id !== id));
      if (activeConversationId === id) {
        startNewChat();
      }
    } catch (err) {
      setError(err.message || "Failed to delete conversation.");
    }
  };

  const sendMessage = async (textInput) => {
    const trimmed = textInput.trim();
    if (!trimmed && !uploadedFile) return;

    setError("");
    const currentFile = uploadedFile;
    const currentPreview = previewUrl;
    const levelToSend = selectedLevel;

    // Optimistic user bubble
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmed || "Analyze attached screenshot",
      imageUrl: currentPreview || null,
      level: levelToSend,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setUploadedFile(null);
    setPreviewUrl(null);
    setLoading(true);

    try {
      if (currentFile) {
        setLoadingStage("Extracting visual context & analyzing with Azure GPT-4...");
        const data = await apiService.uploadScreenshot({
          file: currentFile,
          level: levelToSend,
          prompt: trimmed,
          conversationId: activeConversationId,
        });

        if (data.conversationId && !activeConversationId) {
          setActiveConversationId(data.conversationId);
        }

        // Replace blob preview with persisted Azure Blob URL if returned
        if (data.imageUrl) {
          setMessages((prev) =>
            prev.map((m) => (m.id === userMessage.id ? { ...m, imageUrl: data.imageUrl } : m))
          );
        }

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "bot",
            text: data.gptReply || "No response from Azure GPT-4.",
            level: levelToSend,
            ocrUsed: Boolean(data.ocrText),
            timestamp: new Date().toISOString(),
          },
        ]);
      } else {
        setLoadingStage("Generating Azure GPT-4 response...");
        const data = await apiService.sendChatMessage({
          message: trimmed,
          level: levelToSend,
          conversationId: activeConversationId,
        });

        if (data.conversationId && !activeConversationId) {
          setActiveConversationId(data.conversationId);
        }

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "bot",
            text: data.reply || "No response from Azure GPT-4.",
            level: levelToSend,
            timestamp: new Date().toISOString(),
          },
        ]);
      }

      fetchHistory();
    } catch (err) {
      setError(err.message || "Error connecting to Azure AI services.");
    } finally {
      setLoading(false);
      setLoadingStage("");
    }
  };

  return {
    conversations,
    activeConversationId,
    messages,
    selectedLevel,
    setSelectedLevel,
    uploadedFile,
    previewUrl,
    selectFile,
    clearFile,
    loading,
    loadingStage,
    error,
    setError,
    startNewChat,
    loadConversation,
    removeConversation,
    sendMessage,
  };
}