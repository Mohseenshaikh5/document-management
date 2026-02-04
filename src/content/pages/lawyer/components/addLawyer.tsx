import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import FormInput from "src/components/FormFields/FormFields";
import PageButton from "src/components/PageButton/index";
import { useCreateLawyerMutation, useUpdateLawyerMutation, } from "src/reduxServer/services/lawyer/index";
import { showToast } from "src/utils/toastfy";
import { useTranslation } from "react-i18next";

interface AddLawyerDialogProps {
    open: boolean;
    onCancel: () => void;
    UpdateData?: any;
}

const defaultValues = {
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    gender: "",
    password: "",
    lawyerprofile: {
        license_number: "",
        experience_year: "",
        bio: "",
    },
};
const AddLawyer: React.FC<AddLawyerDialogProps> = ({
    open,
    onCancel,
    UpdateData,
}) => {
    const { t } = useTranslation()
    const [loading, setLoading] = useState(false)
    const [createLawyer] = useCreateLawyerMutation();
    const [updateLawyer] = useUpdateLawyerMutation();
    const { handleSubmit, control, reset } = useForm({
        defaultValues,
    });

    useEffect(() => {
        if (open) {
            if (UpdateData?.id) {
                // EDIT MODE → fill form
                reset({
                    first_name: UpdateData.first_name || "",
                    last_name: UpdateData.last_name || "",
                    email: UpdateData.email || "",
                    mobile: UpdateData.mobile || "",
                    gender: UpdateData.gender || "",
                    password: "",
                    lawyerprofile: {
                        license_number: UpdateData.lawyer_profile?.license_number || "",
                        experience_year: UpdateData.lawyer_profile?.experience_years || "",
                        bio: UpdateData.lawyer_profile?.bio || "",
                    },
                });
            } else {
                // ADD MODE → clear form
                reset(defaultValues);
            }
        }
    }, [open, UpdateData, reset]);



    const onSubmit = async (data: any) => {
        console.log("Form Data Submitted:", data);
        try {
            setLoading(true)
            const payload = {
                first_name: data?.first_name,
                last_name: data?.last_name,
                email: data?.email,
                mobile: data?.mobile,
                gender: data?.gender,
                password: data?.password,
                lawyer_profile: {
                    license_number: data?.lawyerprofile?.license_number,
                    experience_years: data?.lawyerprofile?.experience_year,
                    bio: data?.lawyerprofile?.bio,
                },
            };
            if (UpdateData?.id) {
                const response = await updateLawyer({
                    id: UpdateData.id,
                    data: payload,
                }).unwrap();

                showToast("success", response?.message || "Lawyer updated successfully.");
            } else {
                const response = await createLawyer(payload).unwrap();
                showToast("success", response.message || "Lawyer created successfully");
            }
            reset(defaultValues);
            onCancel();
            setLoading(false)

        } catch (error) {
            console.error("Error creating lawyer:", error);
            showToast("error", "Failed to create lawyer");
            onCancel();
            setLoading(false)

        }
    };

    return (
        <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
            {/* 🔹 Dialog Title */}
            <DialogTitle>{t("add_lawyer")}</DialogTitle>

            {/* 🔹 Dialog Content */}
            <DialogContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2} mt={1}>
                        <Grid item xs={12}>
                            <FormInput
                                name="first_name"
                                label={t("first_name")}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormInput
                                name="last_name"
                                label={t("last_name")}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormInput
                                name="email"
                                label={t("email")}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormInput
                                name="mobile"
                                label={t("mobile")}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>


                        {
                            UpdateData?.id ? "" : (
                                <Grid item xs={12}>
                                    <FormInput
                                        name="password"
                                        label={t("passWord")}
                                        type="password"
                                        control={control}
                                        rules={{ required: t("This Field is Required") }}
                                    />
                                </Grid>
                            )
                        }


                        <Grid item xs={12}>
                            <FormInput
                                name="lawyerprofile.license_number"
                                label={t("license_number")}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormInput
                                name="lawyerprofile.experience_year"
                                label={t("experience_years")}
                                type="number"
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormInput
                                name="lawyerprofile.bio"
                                label={t("Bio")}
                                multiple={true}
                                rows={3}
                                control={control}
                                rules={{ required: t("This Field is Required") }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Controller
                                name="gender"
                                control={control}
                                rules={{ required: t("Gender is required") }}
                                render={({ field }) => (
                                    <RadioGroup {...field} row>
                                        <FormControlLabel
                                            value="M"
                                            control={<Radio />}
                                            label={t("Male")}
                                        />
                                        <FormControlLabel
                                            value="F"
                                            control={<Radio />}
                                            label={t("Female")}
                                        />
                                    </RadioGroup>
                                )}
                            />
                        </Grid>

                        {/* 🔹 Dialog Actions */}
                        <Grid item xs={12}>
                            <DialogActions sx={{ px: 0 }}>
                                <PageButton variant="outlined" onClick={() => {
                                    reset(defaultValues);
                                    onCancel();
                                }}>
                                    {t("Cancel")}
                                </PageButton>
                                <PageButton type="submit" loading={loading  } variant="contained">
                                    {UpdateData?.id ? t("Update") : t("Save")}
                                </PageButton>
                            </DialogActions>
                        </Grid>
                    </Grid>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddLawyer;
