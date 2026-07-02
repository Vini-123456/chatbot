// Mock API service — structured for future Python/PostgreSQL backend integration.
// Endpoints intentionally fail gracefully; logic falls back to local simulation.
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

export interface ChatMessageDTO {
  id: string;
  conversation_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface ConversationDTO {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

/**
 * Send a message to the AI backend.
 * In production this hits POST /api/chat which would:
 *  1. Persist the user message in PostgreSQL
 *  2. Load recent conversation context (memory window)
 *  3. Call the NLP model (e.g. OpenAI / local LLM)
 *  4. Persist + return the assistant message
 */
export async function sendMessage(payload: {
  conversation_id: string;
  message: string;
  history: { role: "user" | "assistant"; content: string }[];
}): Promise<{ reply: string }> {
  try {
    const { data } = await api.post("/chat", payload);
    return data;
  } catch {
    // Backend not connected — fall back to local simulation in the UI layer.
    throw new Error("offline");
  }
}

export async function fetchConversations(): Promise<ConversationDTO[]> {
  const { data } = await api.get("/conversations");
  return data;
}

export async function deleteConversation(id: string): Promise<void> {
  await api.delete(`/conversations/${id}`);
}
