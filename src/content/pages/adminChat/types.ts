export interface ChatMessage {
  userId: string;
  sender: "admin" | "user";
  text: string;
  createdAt: string;
}
