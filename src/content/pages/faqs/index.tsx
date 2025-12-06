import React, { useRef, useState } from 'react'
import { Box, Card, Container, Grid, Typography } from '@mui/material'
import Accordions from '../../../components/Accordion';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import DialogForm from './addFaq';
import { any } from 'prop-types';
import { useDeleteFaqMutation, useGetFaqListQuery, usePostFaqMutation, useUpdateFaqMutation } from '../../../reduxServer/services/faqs';
import Loader from '../../../components/Loader';
import { showToast } from '../../../utils/toastfy';
import { useTranslation } from "react-i18next";
import CommonDialog from '../../../utils/commenModel';






const FaqsPage = () => {
    const { t } = useTranslation()
    const [openModel, setOpenModel] = useState(false);
    const [updateFaq, setUpdateFaq] = useState<any>(null)
    const [deleteFaq, setDeleteFaq] = useState<any>(null)
    const [openAlert, setOpenAlert] = useState(false)
    const { data, isLoading, error, refetch } = useGetFaqListQuery();
    const [AddFaqData] = usePostFaqMutation()
    const [updateFaqData] = useUpdateFaqMutation();
    const [DeleteFaqData] = useDeleteFaqMutation()

    console.log("FAQ Data Fetching>>>", data)
    const getFaqDataList = data?.data || []

    const fetchFaqDataLis = getFaqDataList?.map((faq) => ({
        id: faq.id,
        title: faq.question_en,
        Sub_title: faq.question_ar,
        content: faq.answer_en,
        Sub_content: faq.answer_ar
    }))

    const clearAllFileds = () => {
        setUpdateFaq({
            id: "",
            question_en: "",
            question_ar: "",
            answer_en: "",
            answer_ar: "",
        });
    }

    const handleEditClick = (item: any) => {
        console.log("Update Faq>>>>>", item)
        setUpdateFaq({
            id: item.id,
            question_en: item.title,
            question_ar: item.Sub_title,
            answer_en: item.content,
            answer_ar: item.Sub_content,
        });
        setOpenModel(true);
    };

    const onCloseEdite = () => {
        clearAllFileds()
        setOpenModel(false)
    }

    const handeSubmit = async (data: any) => {
        console.log("FAQ Submitted:", data);
        try {
            if (updateFaq?.id) {
                const res = await updateFaqData({
                    id: updateFaq.id,
                    data: {
                        question_en: data.question_en,
                        question_ar: data.question_ar,
                        answer_en: data.answer_en,
                        answer_ar: data.answer_ar,
                    },
                }).unwrap();

                showToast("success", res.message)
                refetch();
                setOpenModel(false);
                clearAllFileds();

            } else {
                const res = await AddFaqData(data).unwrap();
                console.log("Add FAQ response>>>>:", res);
                showToast("success", res.message)
                refetch();
                setOpenModel(false);
            }

        } catch (err) {
            console.log("FAQ Not Add", err)
            showToast("error", err)
        }
    }

    const handleDeleteClick = (item: any) => {
        setDeleteFaq({
            id: item.id,
            question_en: item.title,
            question_ar: item.Sub_title,
            answer_en: item.content,
            answer_ar: item.Sub_content,
        })
        setOpenAlert(true)
        console.log("Delete Faq Data>>>>", deleteFaq?.id)


    }

    const onDeleteFaq = async () => {
        const faq_id = deleteFaq?.id
        try {
            const res = await DeleteFaqData(faq_id)
            showToast("success", res?.data?.message)
            setOpenAlert(false)
            refetch()
        } catch (err) {
            showToast("error", err)
            console.log("Delete FAQ ", err)
        }

    }

    return (
        <>
            <PageTitleWrapper>
                <PageHeader
                    title={t("faq")}
                    buttonLabel={t("addFaq")}
                    onButtonClick={() => setOpenModel(true)}
                />
            </PageTitleWrapper>
            <Box
                sx={{
                    height: "calc(100vh - 180px)",
                    overflowY: "auto",
                    padding: 2
                }}
            >
                <Container maxWidth="lg">
                    {
                        isLoading ? (<Loader size={60} />) : (
                            <Card>
                                <Accordions
                                    items={fetchFaqDataLis || []}
                                    onEdit={(item) => {
                                        handleEditClick(item);
                                    }}
                                    onDelete={(item) => {
                                        handleDeleteClick(item);
                                    }}
                                />
                            </Card>
                        )
                    }

                </Container>
            </Box>
            <DialogForm
                open={openModel}
                title='Add FAQ'
                onClose={onCloseEdite}
                onSubmit={handeSubmit}
                initialValues={updateFaq}

            />
            <CommonDialog
                open={openAlert}
                onClose={() => setOpenAlert(false)}
                title='Are you sure you want to delete this FAQ?'
                content={deleteFaq?.question_en}
                onConfirm={() => onDeleteFaq()}
                confirmText='Confirm'
            />
        </>

    )
}

export default FaqsPage
