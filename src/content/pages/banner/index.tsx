import { Box, Grid, Container } from '@mui/material'
import React, { useState } from 'react'
import BannerCard from './componate'
import PageTypography from 'src/components/PageTypography/PageTypography'
import CommonDialog from "src/utils/commenModel";
import { PageIcons } from 'src/assets/icons';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from 'src/components/pageHeader';
import { useDeleteBannerMutation, useGetBannersQuery } from 'src/reduxServer/services/banner';
import { apiUrl, baseUrl } from 'src/utils/apis';
import AddBannerDialog from './componate/addBanner';
import { showToast } from 'src/utils/toastfy';
import Loader from 'src/components/Loader';

export const bannerData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200",
    title: "Lawyer Consultation Banner",
    status: "ACTIVE",
    clicks: 2450,
    startDate: "06/01/24",
    endDate: "06/30/24",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200",
    title: "Special Legal Advice Offer",
    status: "SCHEDULED",
    clicks: 1200,
    startDate: "07/01/24",
    endDate: "07/31/24",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1555375771-14b2a63968a9?w=1200",
    title: "Corporate Legal Services",
    status: "INACTIVE",
    clicks: 860,
    startDate: "05/01/24",
    endDate: "05/31/24",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200",
    title: "Business Law Solutions",
    status: "ACTIVE",
    clicks: 1780,
    startDate: "06/10/24",
    endDate: "07/10/24",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1590012314607-cda9d9c3c6c1?w=1200",
    title: "Family Law Consultation",
    status: "ACTIVE",
    clicks: 2150,
    startDate: "06/05/24",
    endDate: "06/25/24",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1551836022-8b2858c9c69b?w=1200",
    title: "Criminal Defense Experts",
    status: "SCHEDULED",
    clicks: 940,
    startDate: "07/05/24",
    endDate: "08/05/24",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200",
    title: "Property Legal Assistance",
    status: "ACTIVE",
    clicks: 1620,
    startDate: "06/15/24",
    endDate: "07/15/24",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200",
    title: "Startup Legal Packages",
    status: "INACTIVE",
    clicks: 530,
    startDate: "04/01/24",
    endDate: "04/30/24",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200",
    title: "Immigration Law Services",
    status: "ACTIVE",
    clicks: 2890,
    startDate: "06/01/24",
    endDate: "06/30/24",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200",
    title: "Contract Review Specialists",
    status: "SCHEDULED",
    clicks: 1100,
    startDate: "07/10/24",
    endDate: "08/10/24",
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200",
    title: "Employment Law Advisors",
    status: "ACTIVE",
    clicks: 1950,
    startDate: "06/12/24",
    endDate: "07/12/24",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1200",
    title: "Intellectual Property Experts",
    status: "INACTIVE",
    clicks: 680,
    startDate: "05/05/24",
    endDate: "05/25/24",
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=1200",
    title: "Tax Law Consultation",
    status: "ACTIVE",
    clicks: 2320,
    startDate: "06/08/24",
    endDate: "07/08/24",
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=1200",
    title: "Real Estate Legal Support",
    status: "SCHEDULED",
    clicks: 980,
    startDate: "07/15/24",
    endDate: "08/15/24",
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
    title: "Divorce & Custody Help",
    status: "ACTIVE",
    clicks: 2670,
    startDate: "06/03/24",
    endDate: "06/28/24",
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1587614382346-ac1b3b7db2f3?w=1200",
    title: "Online Legal Consultation",
    status: "ACTIVE",
    clicks: 3100,
    startDate: "06/01/24",
    endDate: "07/01/24",
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1554774853-b414dca9b8ef?w=1200",
    title: "Banking & Finance Law",
    status: "INACTIVE",
    clicks: 740,
    startDate: "05/10/24",
    endDate: "05/30/24",
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200",
    title: "Insurance Claim Assistance",
    status: "SCHEDULED",
    clicks: 890,
    startDate: "07/20/24",
    endDate: "08/20/24",
  },
  {
    id: 19,
    image: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=1200",
    title: "International Law Experts",
    status: "ACTIVE",
    clicks: 1540,
    startDate: "06/18/24",
    endDate: "07/18/24",
  },
  {
    id: 20,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200",
    title: "Legal Help for SMEs",
    status: "ACTIVE",
    clicks: 1870,
    startDate: "06/07/24",
    endDate: "07/07/24",
  },
];


const BannerPage = () => {
  const [openModel, setOpenModel] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [openDeleteModel, setOpenDeleteModel] = useState(false);
  const [editBanner, setEditBanner] = useState(null);

  const { data, isLoading } = useGetBannersQuery();
  const [deleteBanner] = useDeleteBannerMutation();
  const ImgPAth = baseUrl + "core";

  console.log("Banner data", data);

  const handleOpenModel = (item) => {
    console.log("Banner item", item);
    setSelectedBanner(item);
    setOpenDeleteModel(true);
  }

  const handleAdd = () => {
    setOpenModel(true);
  }
  const hanleEditBanner = (item) => {
    console.log("Edit Banner item", item);
    setEditBanner(item);
    setOpenModel(true);
  }

  const onDelete=async() => {
    try {
      const result = await deleteBanner(selectedBanner?.id).unwrap();
      showToast("success", result?.message || "Banner deleted successfully.");
      console.log("Delete banner result", result);
    } catch (error) {
      showToast("error", error?.message || "Failed to delete banner.");
      console.error("Error deleting banner", error);
    }
    setOpenDeleteModel(false);
  }
  if(isLoading){
    return <Loader />
  }

  return (
    <>

      <PageTitleWrapper>
        <PageHeader
          title="Banner List "
          buttonLabel={"Add New"}
          startIcon={<PageIcons.Add />}
           onButtonClick={handleAdd}

        >

        </PageHeader>
      </PageTitleWrapper>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 5 }}>
        <Grid container spacing={3}>
          {data?.data.map((banner) => (
            <Grid item xs={12} md={4} key={banner.id}>
              <BannerCard
                image={ImgPAth + banner.image_url}
                title={banner.title}
                status={"ACTIVE"}
                clicks={90}
                link={banner?.link}
                openEditeModel={() => hanleEditBanner(banner)}
                openModel={() => handleOpenModel(banner)}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
      <CommonDialog
        open={openDeleteModel}
        onClose={() => setOpenDeleteModel(false)}
        onConfirm={onDelete}
        confirmText={"Conform"}
        title="Banner Details"
        content={
          selectedBanner?.title
        }

       

      />
 <AddBannerDialog
      open={openModel}
      onClose={() => setOpenModel(false)}
      EditeData={editBanner}
 />

    </>
  )
}

export default BannerPage
