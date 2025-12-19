import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Avatar,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { apiUrl } from "../../../../utils/apis"
import { useUpdateProfileMutation } from ".././../../../reduxServer/services/userAccount";
import { showToast } from "../../../../utils/toastfy";
import FormInput from "../../../../components/FormFields/FormFields";
import PageButton from "../../../../components/PageButton";

const UpdateProfileDialog = ({ open, onClose, userData }) => {
    const ImgUrl = apiUrl?.imgUrl
    const [updateProfileData] = useUpdateProfileMutation()
    const [isLoading,setIsLoading] = useState(false)
    const {
        register,
        handleSubmit,
        reset,
        watch,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            first_name: "",
            last_name: "",
            email: "",
            mobile: "",
            address: "",
            city: "",
            photo: null,
        },
    });

    // 🔑 RESET FORM WHEN DATA ARRIVES OR DIALOG OPENS
    useEffect(() => {
        if (userData && open) {
            reset({
                first_name: userData.first_name || "",
                last_name: userData.last_name || "",
                email: userData.email || "",
                mobile: userData.mobile || "",
                address: userData.address || "",
                city: userData.city || "",
                photo: userData?.pic,
            });
        }
    }, [userData, open, reset]);
    console.log("Update Profile Data>>>>", userData)
    const photo = watch("photo");

    const onSubmit = async (data) => {
        try {
            setIsLoading(true)
            const formData = new FormData();

            Object.keys(data).forEach((key) => {
                if (key === "photo" && data.photo?.[0]) {
                    formData.append("photo", data.photo[0]); 
                } else {
                    formData.append(key, data[key]);
                }
            });

            const res = await updateProfileData(formData).unwrap();

            if (res?.code === 200) {
                showToast("success", "Account Data Successfully Updated");
                setIsLoading(false)
            } else {
                showToast("error", "Update Account Failed");
                setIsLoading(false)
            }

            onClose();
        } catch (err) {
            console.error("Update user Account >>>>", err);
        }
    };


    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Update Profile</DialogTitle>

            <DialogContent>
                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    display="flex"
                    flexDirection="column"
                    gap={2}
                    mt={1}
                >
                    <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                            src={photo?.[0] ? URL.createObjectURL(photo[0]) : ImgUrl + userData?.photo}
                            sx={{ width: 64, height: 64 }}
                        />
                        <Button variant="outlined" component="label">
                            Upload Photo
                            <input
                                hidden
                                type="file"
                                accept="image/*"
                                {...register("photo")}
                            />
                        </Button>
                    </Box>

                    <FormInput
                        label="First Name"
                        name="first_name"
                        control={control}
                        rules={{ required: "First name required" }}
                    />


                    <FormInput
                        label="Last Name"
                        name="last_name"
                        rules={{ required: "Last name required" }}
                        control={control}
                    />

                    <FormInput
                        label="Email"
                        name="email"
                        rules={{ required: "email is required" }}
                        control={control}
                    />

                    <FormInput
                        label="Mobile"
                        name="mobile"
                        rules={{ required: "Mobile is required" }}
                        control={control}
                    />

                    <FormInput
                        label="Address"
                        name="address"
                        rules={{ required: "Address is required" }}
                        control={control}
                    />
                    <FormInput
                        label="City"
                        name="city"
                        rules={{ required: "City is required" }}
                        control={control}

                    />

                    <DialogActions>

                        <PageButton onClick={onClose} variant="outlined">
                            Cancel
                        </PageButton>
                        <PageButton type="submit" variant="contained" loading={isLoading}>
                            Update Profile
                        </PageButton>
                       
                    </DialogActions>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default UpdateProfileDialog;
