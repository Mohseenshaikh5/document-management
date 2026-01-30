import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from "@mui/material";
import { useTranslation } from "react-i18next";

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
  confirmText ,
  cancelText ,
  hideActions = false
}) => {

  
  const { t } = useTranslation();

    const resolvedConfirmText = confirmText ?? t("OK");
  const resolvedCancelText = cancelText ?? t("Cancel");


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
          <Button onClick={onClose}>{resolvedCancelText}</Button>
          {onConfirm && (
            <Button variant="contained" onClick={onConfirm}>
              {resolvedConfirmText}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default CommonDialog;

