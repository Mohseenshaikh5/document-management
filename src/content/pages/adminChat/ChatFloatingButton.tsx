import { Fab, Badge } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";

interface Props {
  onClick: () => void;
  unreadCount?: number;
}

const ChatLauncher = ({ onClick, unreadCount = 0 }: Props) => {
  return (
    <Badge
      badgeContent={unreadCount}
      color="error"
      sx={{ position: "fixed", bottom: 24, right: 24, zIndex: 1300 }}
    >
      <Fab color="primary" onClick={onClick}>
        <ChatIcon />
      </Fab>
    </Badge>
  );
};

export default ChatLauncher;
