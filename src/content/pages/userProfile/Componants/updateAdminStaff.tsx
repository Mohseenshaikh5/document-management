import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Switch,
    FormControlLabel,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { number } from "prop-types";
import { useUpdateStaffProfileMutation } from "../../../../reduxServer/services/userAccount";
import { showToast } from "../../../../utils/toastfy";
import PageButton from "../../../../components/PageButton";
import FormInput from "../../../../components/FormFields/FormFields";
import { useTranslation } from "react-i18next";

interface AdminStaffForm {
    id: number;
    employee_id: string;
    date_joined: string;
    is_active_staff: boolean;
}

interface UpdateAdminStaffDialogProps {
    open: boolean;
    onClose: () => void;
    initialData?: AdminStaffForm; 
}

const UpdateAdminStaffDialog: React.FC<UpdateAdminStaffDialogProps> = ({
    open,
    onClose,
    initialData,
}) => {
     
    const [UpdateAdminStaff] = useUpdateStaffProfileMutation()
    const { t } = useTranslation();
    const [loading,setLoading] = useState(false)
    const {
        handleSubmit,
        control,
        reset,
        watch,
        formState: { errors },
    } = useForm<AdminStaffForm>({
        defaultValues: {
            employee_id: "",
            date_joined: "",
            is_active_staff: true,
        },
    });


    useEffect(() => {
        if (initialData && open) {
            reset({
                employee_id: initialData.employee_id || "",
                date_joined: initialData.date_joined || "",
                is_active_staff: initialData.is_active_staff || true,
            });
        }
    }, [initialData, open, reset]);

    const onSubmit = async (data: any) => {
        setLoading(true)
        try {
            const res = await UpdateAdminStaff(data)
            if (res?.data?.code === 200) {
                showToast("success", res?.data?.msg)
                onClose();
            } else {
                showToast("error", "Staff profile Not updated ")
            }
        setLoading(false)

        } catch (err) {
            showToast(
                "error",
                err?.data?.msg || "Something went wrong"
            );
        setLoading(false)

        }


    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{t('Update Admin Staff Profile')}</DialogTitle>

            <DialogContent>
                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    mt={1}
                >
                    <Grid container spacing={2}>
                        {/* Employee ID */}
                        <Grid item xs={12}>
                            <FormInput
                                label={t("Employee ID")}
                                name="Employee id"
                                control={control}
                                rules={{ required: t("Employee ID is required") }}
                            />
                        </Grid>

                       
                        <Grid item xs={12}>
                            <FormInput
                                name={t("date_joined")}
                                control={control}
                                rules={{ required: t("Date of join is required") }}
                                label={t("dateOfJoin")}
                                type="date"
                            />
                        </Grid>

                     
                        <Grid item xs={12}>
                            <Controller
                                name="is_active_staff"
                                control={control}
                                render={({ field }) => (
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                {...field}
                                                checked={field.value}
                                            />
                                        }
                                        label={t("Active Staff")}
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>
                <DialogActions sx={{ px: 0, pt: 3 }}>


                    <PageButton variant="outlined" onClick={onClose}>
                        {t('Cancel')}
                    </PageButton>
                    <PageButton
                        type="submit"
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                        loading={loading}
                    >
                        {t('Update')}
                    </PageButton>
                </DialogActions>
            </DialogContent>


        </Dialog>
    );
};

export default UpdateAdminStaffDialog;
