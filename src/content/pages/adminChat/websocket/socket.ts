// socket.ts
let socket: WebSocket | null = null;
let isConnecting = false;

export const getWebSocket = () => {
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  ) {
    return socket;
  }

  if (isConnecting) return socket;

  isConnecting = true;

  socket = new WebSocket("wss://socketsbay.com/wss/v2/1/demo/");

  socket.onopen = () => {
    console.log("✅ WebSocket connected");
    isConnecting = false;
  };

  socket.onerror = (err) => {
    console.error("❌ WebSocket error", err);
  };

  socket.onclose = () => {
    console.warn("⚠️ WebSocket closed");
    socket = null;
    isConnecting = false;
  };

  return socket;
};
