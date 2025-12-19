import React, { useState } from 'react'
import Profile from './profile'
import { useGetProfileQuery } from '../../../reduxServer/services/userAccount';
import UpdateProfileDialog from './Componants/UpdateProfile';
import UpdateLawyerDialog from './Componants/UpdateLawyer';
import UpdateAdminStaffDialog from './Componants/updateAdminStaff';

const UserProfile = () => {
    const { data, isLoading } = useGetProfileQuery();
    const profileData = data?.data?.account
    const lawyerProfileData =  data?.data?.lawyer_profile
     const staffProfileData =  data?.data?.admin_staff_profile
    const [openModel, setOpenModel] = useState(false)
    const [openLawyerModel,setOpenLawyerModel] = useState(false)
    const [openStaff,setOpenStaff] = useState(false)
    const userData = {
        first_name: profileData?.first_name,
        last_name: profileData?.last_name,
        email: profileData?.email,
        mobile: profileData?.mobile,
        address: profileData?.address,
        city: profileData?.city,
        photo: profileData?.pic,
    };
    const handleOpen = () => {
        setOpenModel(true)
    }
    const handleClose = () => {
        setOpenModel(false)
    }
    const handleOpenlawyeModel=()=>setOpenLawyerModel(true)
    const handleCloseModel = () => setOpenLawyerModel(false)
    const handleOpenStaff = () =>setOpenStaff(true)
    const handleCloseStaff = () =>setOpenStaff(false)

    return (
        <>
            <Profile data={data?.data} onhandle={handleOpen} handleEditProfile={handleOpenlawyeModel} handleStaffProfile={handleOpenStaff} />
            <UpdateProfileDialog open={openModel} onClose={handleClose} userData={userData}  />
                <UpdateLawyerDialog open={openLawyerModel} onClose={handleCloseModel} userData={lawyerProfileData}/>
                <UpdateAdminStaffDialog open={openStaff} onClose={handleCloseStaff} initialData={staffProfileData}/>
        </>
    )
}

export default UserProfile
