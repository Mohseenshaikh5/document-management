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
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { bannerSchema } from "src/content/pages/banner/componate/bannerValidetion";
import {
    useCreateBannerMutation,
    useGetBannerByIdQuery,
    useUpdateBannerMutation,
} from "src/reduxServer/services/banner";
import { showToast } from "src/utils/toastfy";
import { baseUrl } from "src/utils/apis";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";


interface AddBannerDialogProps {
    open: boolean;
    onClose: () => void;
    EditeData?: { id?: string };
}

interface BannerFormValues {
    title: string;
    image?: File;
    start_date: string;
    end_date: string;
    link: string;
    is_active: boolean;
}

const defaultValues: BannerFormValues = {
    title: "",
    image: undefined,
    start_date: "",
    end_date: "",
    link: "",
    is_active: true,
};

const AddBannerDialog = ({ open, onClose, EditeData }: AddBannerDialogProps) => {
    const { t } = useTranslation();
    const isEditMode = Boolean(EditeData?.id);
    const [preview, setPreview] = useState<string | null>(null);

    const { data, isLoading } = useGetBannerByIdQuery(EditeData?.id ? parseInt(EditeData.id) : 0, {
        skip: !isEditMode,
    });

    const [createBanner] = useCreateBannerMutation();
    const [updateBanner] = useUpdateBannerMutation();

const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
} = useForm<BannerFormValues>({
    resolver: yupResolver(bannerSchema) as any,
    defaultValues,
});

    const formatDate = (date?: string) => date?.split("T")[0] || "";

    /* =======================
       Load Edit Data
    ======================= */
    useEffect(() => {
        if (isEditMode && data?.data) {
            reset({
                title: data.data.title,
                image: undefined,
                start_date: formatDate(data.data.start_date),
                end_date: formatDate(data.data.end_date),
                link: data.data.link,
                is_active: data.data.is_active,
            });

            setPreview(baseUrl + "core" + data.data.image_url);
        } else {
            reset(defaultValues);
            setPreview(null);
        }
    }, [isEditMode, data, reset]);

    /* =======================
       Image Upload
    ======================= */
    const handleImageChange = (file: File) => {
        setValue("image", file, { shouldValidate: true });
        setPreview(URL.createObjectURL(file));
    };

    /* =======================
       Submit
    ======================= */
    const onSubmit = async (form: BannerFormValues) => {
        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (key === "image" && !value) return;
            if (key === "is_active") {
                formData.append(key, value ? "true" : "false");
            } else {
                formData.append(key, value as any);
            }
        });

        try {
            if (isEditMode) {
                const res = await updateBanner({
                    id: parseInt(EditeData!.id!),
                    body: formData,
                }).unwrap();

                showToast("success", res?.data?.message || t("Banner updated"));
            } else {
                const res = await createBanner(formData).unwrap();
                showToast("success", res?.data?.message ||  t("Banner created"));
            }

            handleClose();
        } catch (err: any) {
            showToast("error", err?.data?.message || t("Something went wrong"));
        }
    };

    const handleClose = () => {
        reset(defaultValues);
        setPreview(null);
        onClose();
    };

    if (isLoading) return <Loader />;

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>{isEditMode ? t("Edit Banner") : t("Add Banner")}</DialogTitle>

            <DialogContent>
                <Box display="flex" flexDirection="column" gap={2} mt={1}>
                    {/* Image Upload */}
                    <Box
                        component="label"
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
                    >
                        {preview ? (
                            <img
                                src={preview}
                                alt="Banner"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        ) : (
                            <Typography color="text.secondary">
                              {t("Click to upload banner image")}
                            </Typography>
                        )}
                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                e.target.files && handleImageChange(e.target.files[0])
                            }
                        />
                    </Box>

                    <TextField
                        label={t("Title")}
                        {...register("title")}
                        error={!!errors.title}
                        helperText={errors.title?.message}
                    />

                    <TextField
                        label={t("Start Date")}
                        type="date"
                        {...register("start_date")}
                        InputLabelProps={{ shrink: true }}
                        error={!!errors.start_date}
                        helperText={errors.start_date?.message}
                    />

                    <TextField
                        label={t("End Date")}
                        type="date"
                        {...register("end_date")}
                        InputLabelProps={{ shrink: true }}
                        error={!!errors.end_date}
                        helperText={errors.end_date?.message}
                    />

                    <TextField
                        label={t("Link")}
                        {...register("link")}
                        error={!!errors.link}
                        helperText={errors.link?.message}
                    />

                    <Controller
                        name="is_active"
                        control={control}
                        render={({ field }) => (
                            <FormControlLabel
                                control={<Switch {...field} checked={field.value} />}
                                label={t("Active")}
                            />
                        )}
                    />
                </Box>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose}>{t("Cancel")}</Button>
                <Button variant="contained" onClick={handleSubmit(onSubmit)}>
                     {isEditMode ? t("Update") : t("Add")}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddBannerDialog;
