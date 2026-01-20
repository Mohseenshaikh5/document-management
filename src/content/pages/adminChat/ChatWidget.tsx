import {
  Drawer,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useRef, useState } from "react";
import { getWebSocket } from "../adminChat/websocket/socket";

interface ChatMessage {
  userId: string;
  sender: "admin" | "user";
  text: string;
  createdAt: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  userId: string;
  userName: string;
}

const AdminChatDrawer = ({ open, onClose, userId, userName }: Props) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const socketRef = useRef<WebSocket | null>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔌 Attach socket when drawer opens
  useEffect(() => {
    if (!open) return;

    const socket = getWebSocket();
    socketRef.current = socket;

    if (!socket) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const msg: ChatMessage = JSON.parse(event.data);

        if (msg.userId === userId) {
          setMessages((prev) => [...prev, msg]);
        }
      } catch (err) {
        console.error("Invalid socket message", err);
      }
    };

    socket.addEventListener("message", handleMessage);

    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, [open, userId]);

  // 🔌 Send message safely
  const sendMessage = () => {
    if (!input.trim()) return;

    const socket = socketRef.current;

    if (!socket || socket.readyState !== WebSocket.OPEN) {
      console.warn("Socket not ready");
      return;
    }

    const message: ChatMessage = {
      userId,
      sender: "admin",
      text: input,
      createdAt: new Date().toISOString(),
    };


    setMessages((prev) => [...prev, message]);
    socket.send(JSON.stringify(message));
    setInput("");
    console.log("send user msg>>>",setMessages)
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 380,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            p: 2,
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography fontWeight={600}>{userName}</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* MESSAGES */}
        <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
          {messages.map((msg, index) => (
            <Box
              key={index}
              sx={{
                mb: 1,
                display: "flex",
                justifyContent:
                  msg.sender === "admin" ? "flex-end" : "flex-start",
              }}
            >
              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor:
                    msg.sender === "admin"
                      ? "primary.main"
                      : "grey.300",
                  color: msg.sender === "admin" ? "white" : "black",
                  maxWidth: "75%",
                }}
              >
                {msg.text}
              </Box>
            </Box>
          ))}
          <div ref={messagesEndRef} />
        </Box>

        {/* INPUT */}
        <Box sx={{ p: 2, display: "flex", gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <Button variant="contained" onClick={sendMessage}>
            Send
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default AdminChatDrawer;
