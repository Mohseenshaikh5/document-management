import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from "@mui/material";

interface CommonDialogProps {
  open: boolean;
  title?: string;
  content?: React.ReactNode;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  hideActions?: boolean;
}

const CommonDialog: React.FC<CommonDialogProps> = ({
  open,
  title,
  content,
  onClose,
  onConfirm,
  confirmText = "OK",
  cancelText = "Cancel",
  hideActions = false
}) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      {title && <DialogTitle>{title}</DialogTitle>}

      <DialogContent>
        {typeof content === "string" ? (
          <Typography>{content}</Typography>
        ) : (
          content
        )}
      </DialogContent>

      {!hideActions && (
        <DialogActions>
          <Button onClick={onClose}>{cancelText}</Button>
          {onConfirm && (
            <Button variant="contained" onClick={onConfirm}>
              {confirmText}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default CommonDialog;

