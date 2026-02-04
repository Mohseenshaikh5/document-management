import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Avatar,
  Alert,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useRef, useState, memo } from "react";
import { formatChatDate } from "src/utils/help";
import MalePic from "src/assets/avatar/Avatar_male.png";
import FemalePic from "src/assets/avatar/Avatar_female.png";
import { useLazyGetChatHistoryQuery } from "src/reduxServer/services/chatHistroy";
import { useTranslation } from "react-i18next";

/* ---------------- TYPES ---------------- */

interface ChatMessage {
  groups: any;
  id: number;
  text: string;
  senderId: number;
  senderName: string;
  senderPic?: string;
  gender: "M" | "F";
  createdAt: string;
  receiverId: number;

}

interface Props {
  open: boolean;
  onClose: () => void;
  consultationId: number;
  caseId: number;
}


/* ---------------- AVATAR ---------------- */

const AvatarPic = memo(({ msg }: { msg: ChatMessage }) => {
  const src =
    msg.senderPic || (msg.gender === "M" ? MalePic : FemalePic);

  return (
    <Avatar
      src={src}
      sx={{ width: 32, height: 32, mx: 1 }}
    />
  );
});

/* ---------------- COMPONENT ---------------- */

const AdminChatDrawer = ({
  open,
  onClose,
  consultationId,
  caseId = null,
}: Props) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const chatRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);


  const [getChatHistory] = useLazyGetChatHistoryQuery();

  const themeMode = sessionStorage.getItem("themeMode") || "en";

  /* -------- INITIAL LOAD -------- */

  useEffect(() => {
    if (!open) return;

    setMessages([]);
    setPage(1);
    setHasMore(true);
    fetchChatHistory(1, true);
  }, [open]);


//   useEffect(() => {
//   if (!chatRef.current) return;

//   chatRef.current.scrollTop = chatRef.current.scrollHeight;
// }, [messages]);


  /* -------- FETCH CHAT -------- */

  const fetchChatHistory = async (
    pageNumber: number,
    isInitial = false
  ) => {
    if (loadingRef.current || (!hasMore && !isInitial)) return;

    try {
      loadingRef.current = true;
      setError("");

      const container = chatRef.current;
      const prevHeight = container?.scrollHeight || 0;

      const res = await getChatHistory({ case_id: caseId, consultation_id: consultationId, page: pageNumber }).unwrap();

      const apiMessages = res?.results?.messages ?? [];

const formatted: ChatMessage[] = apiMessages
  .map((msg: any) => ({
    id: msg.id,
    text: msg.message_text,
    senderId: msg.sender.id,
    senderName: `${msg.sender.first_name} ${msg.sender.last_name}`,
    senderPic: msg.sender.pic,
    gender: msg.sender.gender,
    createdAt: msg.timestamp,
    receiverId: msg?.receiver?.id,
    groups: msg.sender.groups,
  }))
  .sort(
  (a, b) =>
    new Date(b.createdAt).getTime() -
    new Date(a.createdAt).getTime()
);


      setMessages(prev =>
        isInitial ? formatted : [...formatted, ...prev]
      );

      setHasMore(Boolean(res.next));
      setPage(pageNumber);

      requestAnimationFrame(() => {
        if (!container) return;
        container.scrollTop = isInitial
          ? container.scrollHeight
          : container.scrollHeight - prevHeight;
      });
    } catch (err: any) {
      setError(err?.data?.detail || "Failed to load chat history");
    } finally {
      loadingRef.current = false;
    }
  };

  /* -------- SCROLL -------- */

  const handleScroll = () => {
    const container = chatRef.current;
    if (!container || loadingRef.current) return;

    if (container.scrollTop === 0 && hasMore) {
      fetchChatHistory(page + 1);
    }
  };

  /* -------- RENDER -------- */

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
          <Box>
            <Typography fontWeight={600}>{t("Chat History")}</Typography>
            <Typography fontWeight={600} mt={2}>
              {caseId
                ? t("Case ID Label", { id: caseId })
                : t("Consultation ID Label", { id: consultationId })}
            </Typography>


            <Divider />
          </Box>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>

        </Box>


        {/* BODY */}
        <Box
          ref={chatRef}
          onScroll={handleScroll}
          sx={{
            flex: 1,
            overflowY: "auto",
            p: 2,
          }}
        >
          {hasMore && messages.length > 0 && (
            <Typography
              fontSize={12}
              align="center"
              sx={{ opacity: 0.6, mb: 1 }}
            >
              Loading older messages...
            </Typography>
          )}

          {error || messages.length === 0 && <Alert severity="error">{messages.length === 0 ? "No Chat History available" : error}</Alert>}

          {messages.map((msg, index) => {
            const isSenderRight = msg.groups.includes("Lawyer");

            console.log("reciever Id>>>", msg.receiverId)
            const prev = messages[index - 1];
            const showDate =
              !prev ||
              formatChatDate(prev.createdAt) !==
              formatChatDate(msg.createdAt);

            return (
              <Box key={msg.id}>
                {showDate && (
                  <Box sx={{ textAlign: "center", my: 2 }}>
                    <Typography
                      fontSize={11}
                      sx={{
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                        display: "inline-block",
                      }}
                    >
                      {formatChatDate(msg.createdAt)}
                    </Typography>
                  </Box>
                )}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: isSenderRight ? "row-reverse" : "row",
                    alignItems: "flex-end",
                    mb: 1.5,
                  }}
                >
                  <AvatarPic msg={msg} />

                  <Box sx={{ maxWidth: "70%" }}>
                    <Typography
                      fontSize={11}
                      fontWeight={600}
                      sx={{
                        textAlign: isSenderRight ? "right" : "left",
                        mb: 0.3,
                      }}
                    >
                      {msg.senderName}
                    </Typography>

                    <Box
                      sx={{
                        px: 1.5,
                        py: 1,
                        bgcolor: isSenderRight ? (themeMode === "dark" ? "#ffd0d0" : "primary.main")  : "#ffffff",
                        color: isSenderRight ? (themeMode === "dark" ? "#000" : "#ffff") : "#000",

                        borderRadius: 2,
                        boxShadow: "0 1px 1px rgba(0,0,0,0.15)",
                      }}
                    >
                      <Typography fontSize={14}>
                        {msg.text}
                      </Typography>

                      <Typography
                        fontSize={10}
                        sx={{
                          mt: 0.5,
                          textAlign: "right",
                        }}
                      >
                        {new Date(
                          msg.createdAt
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Drawer>
  );
};

export default AdminChatDrawer;

