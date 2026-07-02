// Lightweight in-browser "AI" simulator. Uses recent message history to feel context-aware.
import type { Message } from "./chatStore";

const greetings = ["hi", "hello", "hey", "yo", "hola"];
const farewells = ["bye", "goodbye", "see you", "cya"];
const thanks = ["thanks", "thank you", "thx", "ty"];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function lastUserName(history: Message[]): string | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    const match = m.content.match(/my name is ([a-zA-Z]{2,20})/i);
    if (match) return match[1];
  }
  return null;
}

export function simulateReply(input: string, history: Message[]): string {
  const text = input.trim();
  const lower = text.toLowerCase();
  const name = lastUserName(history);
  const namePrefix = name ? `${name}, ` : "";

  if (greetings.some((g) => lower === g || lower.startsWith(g + " "))) {
    return `${pick(["Hey there!", "Hello!", "Hi!"])} ${namePrefix}how can I help you today?`;
  }

  if (farewells.some((f) => lower.includes(f))) {
    return `Goodbye${name ? ", " + name : ""}! 👋 Your conversation is saved — come back anytime.`;
  }

  if (thanks.some((t) => lower.includes(t))) {
    return "You're very welcome! Anything else I can help with?";
  }

  if (/what.*(your )?name/.test(lower)) {
    return "I'm **Aether**, your AI assistant with persistent context memory.";
  }

  if (/what.*my name/.test(lower)) {
    return name
      ? `Your name is **${name}** — I remembered from earlier in our chat.`
      : "I don't think you've told me your name yet. What should I call you?";
  }

  if (/remember|memory|context/.test(lower)) {
    return `Yes — I keep track of our conversation. Right now I have **${history.length}** message${history.length === 1 ? "" : "s"} of context in this chat. In production, this would be persisted in PostgreSQL.`;
  }

  if (lower.endsWith("?")) {
    return `That's a great question. Here's how I'd think about it:\n\n1. Break the problem into smaller pieces\n2. Look at what context we already have\n3. Compose an answer that fits\n\nWant me to go deeper on any part?`;
  }

  if (/code|function|javascript|python|sql/.test(lower)) {
    return "Here's a quick example you might find useful:\n\n```ts\nfunction greet(name: string) {\n  return `Hello, ${name}!`;\n}\n```\n\nWant me to adapt it to your use case?";
  }

  // Generic context-aware reply
  const echo = text.length > 80 ? text.slice(0, 80) + "…" : text;
  return `${namePrefix}I hear you on *"${echo}"*. Tell me more — what would you like to do next?`;
}

export const responseDelay = () => 700 + Math.random() * 900;
