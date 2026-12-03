// The Pendo agent is loaded by the Pendo install snippet, so it may be missing at runtime.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
