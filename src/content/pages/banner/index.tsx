// import { Box, Grid, Container } from '@mui/material'
// import React, { useState } from 'react'
// import BannerCard from './componate'
// import PageTypography from 'src/components/PageTypography/PageTypography'
// import CommonDialog from "src/utils/commenModel";
// import { PageIcons } from 'src/assets/icons';
// import PageTitleWrapper from 'src/components/PageTitleWrapper';
// import PageHeader from 'src/components/pageHeader';
// import { useDeleteBannerMutation, useGetBannersQuery } from 'src/reduxServer/services/banner';
// import { apiUrl, baseUrl } from 'src/utils/apis';
// import AddBannerDialog from './componate/addBanner';
// import { showToast } from 'src/utils/toastfy';
// import Loader from 'src/components/Loader';




// const BannerPage = () => {
//   const [openModel, setOpenModel] = useState(false);
//   const [selectedBanner, setSelectedBanner] = useState(null);
//   const [openDeleteModel, setOpenDeleteModel] = useState(false);
//   const [editBanner, setEditBanner] = useState(null);

//   const { data, isLoading } = useGetBannersQuery();
//   const [deleteBanner] = useDeleteBannerMutation();
//   const ImgPAth = baseUrl + "core";

//   console.log("Banner data", data);

//   const handleOpenModel = (item) => {
//     console.log("Banner item", item);
//     setSelectedBanner(item);
//     setOpenDeleteModel(true);
//   }

//   const handleAdd = () => {
//     setOpenModel(true);
//   }
  
//   const hanleEditBanner = (item) => {
//     console.log("Edit Banner item", item);
//     setEditBanner(item);
//     setOpenModel(true);
//   }

//   const onDelete=async() => {
//     try {
//       const result = await deleteBanner(selectedBanner?.id).unwrap();
//       showToast("success", result?.message || "Banner deleted successfully.");
//       console.log("Delete banner result", result);
//     } catch (error) {
//       showToast("error", error?.message || "Failed to delete banner.");
//       console.error("Error deleting banner", error);
//     }
//     setOpenDeleteModel(false);
//   }
//   if(isLoading){
//     return <Loader />
//   }

//   return (
//     <>

//       <PageTitleWrapper>
//         <PageHeader
//           title="Banner List "
//           buttonLabel={"Add New"}
//           startIcon={<PageIcons.Add />}
//            onButtonClick={handleAdd}

//         >

//         </PageHeader>
//       </PageTitleWrapper>

//       <Container maxWidth="xl" sx={{ mt: 4, mb: 5 }}>
//         <Grid container spacing={3}>
//           {data?.data.map((banner) => (
//             <Grid item xs={12} md={4} key={banner.id}>
//               <BannerCard
//                 image={ImgPAth + banner.image_url}
//                 title={banner.title}
//                 status={"ACTIVE"}
                
//                 link={banner?.link}
//                 openEditeModel={() => hanleEditBanner(banner)}
//                 openModel={() => handleOpenModel(banner)}
//                 id={banner.id}
//               />
//             </Grid>
//           ))}
//         </Grid>
//       </Container>
//       <CommonDialog
//         open={openDeleteModel}
//         onClose={() => setOpenDeleteModel(false)}
//         onConfirm={onDelete}
//         confirmText={"Conform"}
//         title="Banner Details"
//         content={
//           selectedBanner?.title
//         }

       

//       />
//  <AddBannerDialog
//       open={openModel}
//       onClose={() => setOpenModel(false)}
//       EditeData={editBanner}
//  />

//     </>
//   )
// }

// export default BannerPage

import { Grid, Container } from "@mui/material";
import React, { useState, useMemo } from "react";
import BannerCard from "./componate";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import PageHeader from "src/components/pageHeader";
import {
  useDeleteBannerMutation,
  useGetBannersQuery,
} from "src/reduxServer/services/banner";
import { baseUrl } from "src/utils/apis";
import AddBannerDialog from "./componate/addBanner";
import { showToast } from "src/utils/toastfy";
import Loader from "src/components/Loader";
import CommonDialog from "src/utils/commenModel";
import { PageIcons } from "src/assets/icons";
import Paginations from "src/components/Pagination/Pagination";
import addBanner from "../../../assets/img/advertismnet1.png"
import NoDataFound from "src/components/NoDataFound";
import { useTranslation } from "react-i18next";

const ITEMS_PER_PAGE = 10;

const BannerPage = () => {
  const { t } = useTranslation();
  const [openModel, setOpenModel] = useState(false);
  const [openDeleteModel, setOpenDeleteModel] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState<any>(null);
  const [editBanner, setEditBanner] = useState<any>(null);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useGetBannersQuery();
  const [deleteBanner] = useDeleteBannerMutation();
  const ImgPAth = baseUrl + "core";

  const banners = data?.data || [];

  // Client-side pagination (memoized)
  const paginatedBanners = useMemo(() => {
    return banners.slice(
      (page - 1) * ITEMS_PER_PAGE,
      page * ITEMS_PER_PAGE
    );
  }, [banners, page]);

    const hanleEditBanner = (item) => {
    console.log("Edit Banner item", item);
    setEditBanner(item);
    setOpenModel(true);
  }

    const handleOpenModel = (item) => {
    console.log("Banner item", item);
    setSelectedBanner(item);
    setOpenDeleteModel(true);
  }

  const handleDelete = async () => {
    try {
      const res = await deleteBanner(selectedBanner.id).unwrap();
     showToast("success", res?.message || t("Banner deleted successfully"));
      setOpenDeleteModel(false);
      setPage(1); // reset page after delete
    } catch (err: any) {
     showToast("error", err?.message || t("Delete failed"));
    }
  };

  if (isLoading) return <Loader />;

  if(banners.length===0){
return <NoDataFound/>
  }

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t("Banner List")}
          buttonLabel={t("Add New")}
          startIcon={<PageIcons.Add />}
          onButtonClick={() => {
            setEditBanner(null);
            setOpenModel(true);
          }}
        />
      </PageTitleWrapper>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 5 }}>
        <Grid container spacing={3}>
          {paginatedBanners.map((banner: any) => (
            <Grid item xs={12} md={4} key={banner.id}>
            <BannerCard
                image={banner.image_url?banner.image_url:addBanner}
                title={banner.title}
                status={"ACTIVE"}
                
                link={banner?.link}
                openEditeModel={() => hanleEditBanner(banner)}
                openModel={() => handleOpenModel(banner)}
                id={banner.id}
              />
            </Grid>
          ))}
        </Grid>

        {/* CLIENT-SIDE PAGINATION */}
        <Paginations
          page={page}
          totalItems={banners.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onChange={setPage}
        />
      </Container>

      {/* DELETE MODAL */}
      <CommonDialog
        open={openDeleteModel}
        onClose={() => setOpenDeleteModel(false)}
        onConfirm={handleDelete}
        confirmText={t("Confirm")}
        title={t("You want to delete this banner")}

        content={selectedBanner?.title}
      />

      {/* ADD / EDIT MODAL */}
      <AddBannerDialog
        open={openModel}
        onClose={() => setOpenModel(false)}
        EditeData={editBanner}
      />
    </>
  );
};

export default BannerPage;
