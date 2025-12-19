import React, { useEffect } from "react";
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
        console.log("Updated Admin Staff:", data);
        try {
            const res = await UpdateAdminStaff(data)
            console.log("Update admin Staff", res)
            if (res?.data?.code === 200) {
                showToast("success", res?.data?.msg)
                onClose();
            } else {
                showToast("error", "Staff profile Not updated ")
            }

        } catch (err) {
            showToast(
                "error",
                err?.data?.msg || "Something went wrong"
            );

        }


    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Update Admin Staff Profile</DialogTitle>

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
                                label="Employee ID"
                                name="employee_id"
                                control={control}
                                rules={{ required: "Employee ID is required" }}
                            />
                        </Grid>

                        {/* Date of Join */}
                        <Grid item xs={12}>
                            <FormInput
                                name="date_joined"
                                control={control}
                                rules={{ required: "Date of join is required" }}
                                label="Date of Join"
                                type="date"
                   
                            />
                        </Grid>

                        {/* Active Switch */}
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
                                        label="Active Staff"
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>
                <DialogActions sx={{ px: 0, pt: 3 }}>


                    <PageButton variant="outlined" onClick={onClose}>
                        Cancel
                    </PageButton>
                    <PageButton
                        type="submit"
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                    >
                        Update
                    </PageButton>
                </DialogActions>
            </DialogContent>


        </Dialog>
    );
};

export default UpdateAdminStaffDialog;
