import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Switch,
    FormControlLabel,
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
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PageTypography from "src/components/PageTypography/PageTypography";
import FormInput from "src/components/FormFields/FormFields";
import PageButton from "src/components/PageButton";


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

    const [loading, setLoading] = useState(false)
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

            setPreview(data.data.image_url);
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
        setLoading(true)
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

                showToast("success", res?.data?.message || "Banner updated");
            } else {
                const res = await createBanner(formData).unwrap();
                showToast("success", res?.data?.message || "Banner created");
            }
            setLoading(false)
            handleClose();
        } catch (err: any) {
            showToast("error", err?.data?.message || "Something went wrong");
            setLoading(false)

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
                            <PageTypography color="text.secondary">
                                {t("Click to upload banner image")}
                            </PageTypography>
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

                    <FormInput
                        name="title"
                        label={t("Title")}
                        control={control}
                        rules={{ required: "title" }}
                    />


                    <FormInput
                        name="start_date"
                        label={t("Start Date")}
                        type="date"
                        control={control}
                        rules={{ required: "start_date" }}
                    />

                    <FormInput
                        name="end_date"
                        label={t("End Date")}
                        type="date"
                        control={control}
                        rules={{ required: "end_date jjj" }}
                    />
                    <FormInput
                        name="link"
                        label={t("Link")}
                        control={control}
                        rules={{ required: "link" }}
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
                <PageButton variant="text" onClick={handleClose}>{t("Cancel")}</PageButton>
                <PageButton variant="contained" loading={loading} onClick={handleSubmit(onSubmit)}>
                    {isEditMode ? t("Update") : t("Add")}
                </PageButton>
            </DialogActions>
        </Dialog>
    );
};

export default AddBannerDialog;
