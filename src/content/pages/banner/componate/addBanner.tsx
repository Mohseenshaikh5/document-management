import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Switch,
    FormControlLabel,
    Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect } from "react";
import { bannerSchema } from "src/content/pages/banner/componate/bannerValidetion";
import { useCreateBannerMutation } from "src/reduxServer/services/banner";
import { showToast } from "src/utils/toastfy";

interface AddBannerDialogProps {
    open: boolean;
    onClose: () => void;
    EditeData?: any;

}

interface BannerFormValues {
    title: string;
    image: File;
    start_date: string;
    end_date: string;
    link: string;
    is_active: boolean;
}

const AddBannerDialog = ({ open, onClose, EditeData }: AddBannerDialogProps) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [createBanner] = useCreateBannerMutation();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        reset,
    } = useForm<BannerFormValues>({
        resolver: yupResolver(bannerSchema) as any,
        defaultValues: {
            title: "",
            image: undefined as any,
            start_date: "",
            end_date: "",
            link: "",
            is_active: true,
        },
    });


     useEffect(() => {
        if (open && EditeData?.id) {
          // EDIT MODE → fill form
          reset({
            title: EditeData?.title || "",
            image: undefined as any,
            start_date: EditeData?.start_date || "",
            end_date: EditeData?.end_date || "",
            link: EditeData?.link || "",
            is_active: EditeData?.is_active || true,
          });
    
    
        } else 
          // ADD MODE → clear form
          reset({
            title: "",
            image: undefined as any,
            start_date: "",
            end_date: "",
            link: "",
            is_active: true,
          });
        
      }, [open, EditeData, reset]);

    // 🔹 Cleanup preview URL
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleImageChange = (file: File) => {
        setValue("image", file, { shouldValidate: true });
        setPreview(URL.createObjectURL(file));
    };

    const submitHandler = async (data: BannerFormValues) => {
        const formData = new FormData();
        try {
            Object.entries(data).forEach(([key, value]) => {
                formData.append(key, value as any);
            });

            const result = await createBanner(formData);
            showToast('success', result?.data?.message || "Banner created successfully.")
            console.log("Create banner result", result);
        } catch (error) {
            showToast('error', (error as any)?.data?.message || "Failed to create banner.")
            console.error("Error creating banner", error);

        }

        reset();
        setPreview(null);
        onClose();
        
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add Banner</DialogTitle>

            <DialogContent>
                <Box display="flex" flexDirection="column" gap={2} mt={1}>

                    {/* IMAGE UPLOAD FIRST */}
                    <Box
                        sx={{
                            border: "2px dashed #ccc",
                            borderRadius: 1,
                            height: 200,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            overflow: "hidden",
                        }}
                        component="label"
                    >
                        {preview ? (
                            <img
                                src={preview}
                                alt="Preview"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                            />
                        ) : (
                            <Typography color="text.secondary">
                                Click to upload banner image
                            </Typography>
                        )}

                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) =>
                                e.target.files && handleImageChange(e.target.files[0])
                            }
                        />
                    </Box>

                    {errors.image && (
                        <Typography color="error" variant="caption">
                            {errors.image.message}
                        </Typography>
                    )}

                    {/* OTHER FIELDS */}
                    <TextField
                        label="Title"
                        {...register("title")}
                        error={!!errors.title}
                        helperText={errors.title?.message}
                    />
{EditeData?.id && (
    <>
                    <TextField
                        label="Start Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        {...register("start_date")}
                        error={!!errors.start_date}
                        helperText={errors.start_date?.message}
                    />

                    <TextField
                        label="End Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        {...register("end_date")}
                        error={!!errors.end_date}
                        helperText={errors.end_date?.message}
                    />
                    </>
                    )}

                    <TextField
                        label="Link"
                        {...register("link")}
                        error={!!errors.link}
                        helperText={errors.link?.message}
                    />

                    <FormControlLabel
                        control={<Switch {...register("is_active")} defaultChecked />}
                        label="Active"
                    />
                </Box>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit(submitHandler)}>
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddBannerDialog;
