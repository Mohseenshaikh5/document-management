import { Container, Grid } from '@mui/material'
import React, { useMemo } from 'react'
import DocumentsSection from './documentData'
import { useParams } from 'react-router-dom'
import { useGetDetailsConsultationsQuery } from 'src/reduxServer/services/consultations'
import Loader from 'src/components/Loader'
import PageTitleWrapper from 'src/components/PageTitleWrapper'
import PageHeader from 'src/components/pageHeader'
import PageTypography from 'src/components/PageTypography/PageTypography'
import { useTranslation } from 'react-i18next'
const DocumentPage = () => {
    const { id } = useParams()
    const { t } = useTranslation();
    const { data, isLoading, refetch, } = useGetDetailsConsultationsQuery(id!, { skip: !id, });
    const consultation = useMemo(() => data?.consultation.documents, [data]);

    if (isLoading) {
        return <Loader />
    }
    return (
        <>
            <PageTitleWrapper>
                <PageHeader title={t("Documents List")} />
            </PageTitleWrapper>
            <Container maxWidth="xl" sx={{ marginTop: "20px" }}>
                {consultation.length === 0 ? (
                    <PageTypography variant='h3' sx={{ textAlign: "center",marginTop:20 }}>
                        No Documents Found
                    </PageTypography>
                ) : (
                    <Grid container spacing={2}>
                        {consultation.map((item: any) => (
                            <Grid item xs={12} sm={6} md={4} key={item.id}>
                                <DocumentsSection doc={item} />
                            </Grid>
                        ))}
                    </Grid>
                )}
                {/* <Grid container spacing={2}>
                 
                {consultation.map((item)=>(
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <DocumentsSection  doc={item} />
                    </Grid>
                    
                ))

                }
                </Grid> */}
            </Container>
        </>
    )
}

export default DocumentPage
