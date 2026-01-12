import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
// import { mockUsers } from "./mockUsers";

interface Props {
  open: boolean;
  onClose: (event: {}, reason: "backdropClick" | "escapeKeyDown") => void;
  onSelectUser: (userId: string, name: string) => void;
}

export const mockUsers = [
  { id: "user_1", name: "John Doe" },
  { id: "user_2", name: "Jane Smith" },
  { id: "user_3", name: "Alex Johnson" },
];
const AdminUserListDrawer = ({ open, onClose,onSelectUser }: Props) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 320 }}>
        <Typography sx={{ p: 2 }} fontWeight={600}>
          Users
        </Typography>

        <List>
          {mockUsers.map((user) => (
            <ListItemButton
              key={user.id}
              onClick={() => onSelectUser(user.id, user.name)}
            >
              <ListItemText primary={user.name} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default AdminUserListDrawer;
