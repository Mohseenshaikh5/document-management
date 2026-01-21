// import {
//   Drawer,
//   Box,
//   Typography,
//   IconButton,
//   Avatar,
//   Alert,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { formatChatDate } from "src/utils/help";
// import MalePic from "src/assets/avatar/Avatar_male.png";
// import FemalePic from "src/assets/avatar/Avatar_female.png"
// import { useLazyGetChatHistoryQuery } from "src/reduxServer/services/chatHistroy";


// interface ChatMessage {
//   id: number;
//   text: string;
//   senderId: number;
//   senderName: string;
//   senderPic?: string;
//   createdAt: string;
//   recieverId: number;
// }

// interface Props {
//   open: boolean;
//   onClose: () => void;
//   consultationId: number;
//   caseId: number;
// }

// const LOGGED_IN_USER_ID = 40;

// const avterPic = ({ msg }) => {
//   const defaultPic = msg.senderPic ? msg.senderPic : (msg.gender === "M" ? MalePic : FemalePic);
//   return (
//     <Avatar
//       src={defaultPic}
//       sx={{
//         width: 32,
//         height: 32,
//         mx: 1,
//       }}
//     />
//   )
// }


// const AdminChatDrawer = ({ open, onClose, consultationId,caseId }: Props) => {
//   const [messages, setMessages] = useState<ChatMessage[]>([]);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [error, setError] = useState("");

//   const chatRef = useRef<HTMLDivElement | null>(null);
//   const loadingRef = useRef(false);
  

//   const [
//     getChatHistory,
//     { isLoading, isError },
//   ] = useLazyGetChatHistoryQuery();


//   /* ---------------- INITIAL LOAD ---------------- */
//   useEffect(() => {
//     if (!open) return;

//     setMessages([]);
//     setPage(1);
//     setHasMore(true);

//     fetchChatHistory(1, true);
//   }, [open]);

//   /* ---------------- FETCH CHAT ---------------- */
  
//   const fetchChatHistory = async (
//   pageNumber: number,
//   isInitial = false
// ) => {
//   if (loadingRef.current || (!hasMore && !isInitial)) return;

//   try {
//     loadingRef.current = true;
//     setError("");

//     const container = chatRef.current;
//     const prevScrollHeight = container?.scrollHeight || 0;

//     // 🔁 RTK QUERY CALL
//     const res = await getChatHistory({
//       case_id: caseId,
//       consultation_id: consultationId,
//       page: pageNumber,
//     }).unwrap();

//     const apiMessages = res?.results?.messages || [];

//     const formatted: ChatMessage[] = apiMessages.map((msg: any) => ({
//       id: msg.id,
//       text: msg.message_text,
//       senderId: msg.sender.id,
//       senderName: `${msg.sender.first_name} ${msg.sender.last_name}`,
//       senderPic: msg.sender.pic,
//       createdAt: msg.timestamp,
//       recieverId: msg.receiver.id,
//       gender: msg.sender.gender,
//     }));

//     setMessages((prev) =>
//       isInitial ? formatted : [...formatted, ...prev]
//     );

//     setHasMore(Boolean(res.next));
//     setPage(pageNumber);

//     requestAnimationFrame(() => {
//       if (!container) return;

//       if (isInitial) {
//         container.scrollTop = container.scrollHeight;
//       } else {
//         container.scrollTop =
//           container.scrollHeight - prevScrollHeight;
//       }
//     });
//   } catch (err: any) {
//     setError(err?.data?.detail || "Failed to load chat history");
//   } finally {
//     loadingRef.current = false;
//   }
// };

//   /* ---------------- SCROLL HANDLER ---------------- */
//   const handleScroll = () => {
//     const container = chatRef.current;
//     if (!container || loadingRef.current) return;

//     if (container.scrollTop === 0 && hasMore) {
//       fetchChatHistory(page + 1);
//     }
//   };

//   return (
//     <Drawer anchor="right" open={open} onClose={onClose}>
//       <Box sx={{ width: 380, height: "100vh", display: "flex", flexDirection: "column" }}>
//         {/* HEADER */}
//         <Box
//           sx={{
//             p: 2,
//             borderBottom: "1px solid #e0e0e0",
//             display: "flex",
//             justifyContent: "space-between",
//           }}
//         >
//           <Typography fontWeight={600}>Chat History</Typography>
//           <IconButton onClick={onClose}>
//             <CloseIcon />
//           </IconButton>
//         </Box>

//         {/* CHAT BODY */}
//         <Box
//           ref={chatRef}
//           onScroll={handleScroll}
//           sx={{
//             flex: 1,
//             overflowY: "auto",
//             p: 2,
//             bgcolor: "#c1afaf47",
//           }}
//         >

//           {hasMore && messages.length > 0
//             && (
//               <Typography
//                 fontSize={12}
//                 align="center"
//                 sx={{ opacity: 0.6, mb: 1 }}
//               >
//                 Loading older messages...
//               </Typography>
//             )}
//           {error && <Alert severity="error">{error}</Alert>}

//           {/* {!loading &&
//             !error && */}
//           {/* {messages.map((msg) => {
//             const isMe = msg.senderId === msg.recieverId;
//             console.log("msg.senderId>>>>>>>>", msg.senderId);

//             return (
//               <Box
//                 key={msg.id}
//                 sx={{
//                   display: "flex",
//                   mb: 2,
//                   flexDirection: isMe ? "row-reverse" : "row",
//                   alignItems: "flex-end",
//                 }}
//               >
                
//                 <Avatar
//                   src={msg.senderPic}
//                   sx={{ width: 32, height: 32, mx: 1 }}
//                 />

              
//                 <Box sx={{ maxWidth: "70%", }}>
                  
//                   <Box
//                     sx={{
//                       bgcolor: isMe ? "primary.main" : "grey.300",
//                       color: isMe ? "white" : "black",
//                       px: 2,
//                       py: 1,
//                       borderRadius: 2,
//                       mt: 0.5,
//                     }}
//                   >
//                     <Typography fontSize={14}>{msg.text}</Typography>
//                   </Box>

                  
//                   <Typography
//                     fontSize={11}
//                     color="text.secondary"
//                     sx={{
//                       mt: 0.5,
//                       textAlign: isMe ? "right" : "left",
//                     }}
//                   >
//                     {msg.senderName} •{" "}
//                     {new Date(msg.createdAt).toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })}
//                   </Typography>
//                 </Box>
//               </Box>

//             );
//           })} */}
//           {messages.map((msg, index) => {
//             const isMe = msg.senderId === LOGGED_IN_USER_ID;

//             const prevMsg = messages[index - 1];
//             const showDate =
//               !prevMsg ||
//               formatChatDate(prevMsg.createdAt) !== formatChatDate(msg.createdAt);

//             return (
//               <Box key={msg.id}>
//                 {/* DATE SEPARATOR */}
//                 {showDate && (
//                   <Box sx={{ textAlign: "center", my: 2 }}>
//                     <Typography
//                       fontSize={11}
//                       sx={{
//                         display: "inline-block",
//                         px: 2,
//                         py: 0.5,
//                         bgcolor: "#e0e0e0",
//                         borderRadius: 2,
//                       }}
//                     >
//                       {formatChatDate(msg.createdAt)}
//                     </Typography>
//                   </Box>
//                 )}

//                 {/* MESSAGE ROW */}
//                 <Box
//                   sx={{
//                     display: "flex",
//                     flexDirection: isMe ? "row-reverse" : "row",
//                     alignItems: "flex-end",
//                     mb: 1.5,
//                   }}
//                 >
//                   {/* AVATAR */}
//                   {avterPic({ msg })}

//                   {/* CONTENT */}
//                   <Box sx={{ maxWidth: "70%" }}>

//                     <Typography
//                       fontSize={11}
//                       fontWeight={600}
//                       sx={{
//                         textAlign: isMe ? "right" : "left",
//                         mb: 0.3,
//                       }}
//                     >
//                       {msg.senderName}
//                     </Typography>


//                     <Box
//                       sx={{
//                         px: 1.5,
//                         py: 1,
//                         bgcolor: isMe ? "primary.main" : "#ffffff",
//                         color: isMe ? "#ffffff" : "#000",
//                         borderRadius: 2,
//                         boxShadow: "0 1px 1px rgba(0,0,0,0.15)",
//                       }}
//                     >
//                       <Typography fontSize={14}>{msg.text}</Typography>

//                       {/* TIME */}
//                       <Typography
//                         fontSize={10}
//                         sx={{
//                           mt: 0.5,
//                           textAlign: "right",
//                           color: isMe ? "#ffffff" : "#000",
//                         }}
//                       >
//                         {new Date(msg.createdAt).toLocaleTimeString([], {
//                           hour: "2-digit",
//                           minute: "2-digit",
//                         })}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Box>
//               </Box>
//             );
//           })}

//         </Box>
//       </Box>
//     </Drawer>
//   );
// };

// export default AdminChatDrawer;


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

/* ---------------- TYPES ---------------- */

interface ChatMessage {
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

const LOGGED_IN_USER_ID = 40;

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
  caseId=null,
}: Props) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  const chatRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);

  const [getChatHistory] = useLazyGetChatHistoryQuery();

  /* -------- INITIAL LOAD -------- */

  useEffect(() => {
    if (!open) return;

    setMessages([]);
    setPage(1);
    setHasMore(true);
    fetchChatHistory(1, true);
  }, [open]);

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
// if(!caseId){
// caseId=undefined
// }     
  const res = await getChatHistory({ case_id: caseId, consultation_id: consultationId, page: pageNumber }).unwrap();

  const apiMessages = res?.results?.messages ?? [];

      const formatted: ChatMessage[] = apiMessages.map((msg: any) => ({
        id: msg.id,
        text: msg.message_text,
        senderId: msg.sender.id,
        senderName: `${msg.sender.first_name} ${msg.sender.last_name}`,
        senderPic: msg.sender.pic,
        gender: msg.sender.gender,
        createdAt: msg.timestamp,
        receiverId: msg.receiver.id,
      }));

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
          <Typography fontWeight={600}>Chat History</Typography>
          <Typography fontWeight={600} mt={2}>{caseId?`Case ID: ${caseId}`:`Consultation ID: ${consultationId}`}</Typography>
          <Divider/>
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
            bgcolor: "#f5f5f5",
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

          {error || messages.length === 0 && <Alert severity="error">{messages.length === 0  ? "No Chat History available" : error}</Alert>}

          {messages.map((msg, index) => {
            const isMe = msg.senderId === LOGGED_IN_USER_ID;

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
                        bgcolor: "#e0e0e0",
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
                    flexDirection: isMe ? "row-reverse" : "row",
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
                        textAlign: isMe ? "right" : "left",
                        mb: 0.3,
                      }}
                    >
                      {msg.senderName}
                    </Typography>

                    <Box
                      sx={{
                        px: 1.5,
                        py: 1,
                        bgcolor: isMe
                          ? "primary.main"
                          : "#fff",
                        color: isMe ? "#fff" : "#000",
                        borderRadius: 2,
                        boxShadow:
                          "0 1px 1px rgba(0,0,0,0.15)",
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

