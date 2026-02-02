import React, { useMemo, useState } from 'react';
import { Box, Card, Container } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { PageIcons } from '../../../assets/icons';
import Accordions from '../../../components/Accordion';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import DialogForm from './addFaq';
import Loader from '../../../components/Loader';
import CommonDialog from '../../../utils/commenModel';
import { showToast } from '../../../utils/toastfy';

import {
  useDeleteFaqMutation,
  useGetFaqListQuery,
  usePostFaqMutation,
  useUpdateFaqMutation
} from '../../../reduxServer/services/faqs';
import NoDataFound from '../../../components/NoDataFound';
import Paginations from 'src/components/Pagination/Pagination';

/* ===================== TYPES ===================== */

interface FaqFormValues {
  id?: number | string;
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
}

interface DeleteTarget {
  id: number;
  question: string;
}

/* ===================== CONSTANTS ===================== */

const DEFAULT_FAQ_VALUES: FaqFormValues = {
  id: '',
  question_en: '',
  question_ar: '',
  answer_en: '',
  answer_ar: ''
};

/* ===================== COMPONENT ===================== */

const ITEMS_PER_PAGE = 10;

const FaqsPage: React.FC = () => {
  const { t } = useTranslation();

  const [openModal, setOpenModal] = useState(false);
  const [faqForm, setFaqForm] = useState<FaqFormValues>(DEFAULT_FAQ_VALUES);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [openAlert, setOpenAlert] = useState(false);
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useGetFaqListQuery();
  const [addFaq] = usePostFaqMutation();
  const [updateFaq] = useUpdateFaqMutation();
  const [deleteFaq] = useDeleteFaqMutation();

  /* ===================== MEMOIZED FAQ LIST ===================== */

  const faqList =
    data?.data.flatMap((faq: any) => [
      {
        id: faq.id,
        title: faq.question_en,
        Sub_title: '',
        content: faq.answer_en,
        Sub_content: '',
        lang: 'en',
        full: faq
      },
      {
        id: faq.id,
        title: faq.question_ar,
        Sub_title: '',
        content: faq.answer_ar,
        Sub_content: '',
        lang: 'ar',
        full: faq
      }
    ]) || [];

  const paginatedfaqList = useMemo(() => {
    return faqList.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  }, [faqList, page]);

  /* ===================== HANDLERS ===================== */

  const resetForm = () => setFaqForm(DEFAULT_FAQ_VALUES);

  const handleEdit = ({ full }: any) => {
    setFaqForm({
      id: full.id,
      question_en: full.question_en,
      question_ar: full.question_ar,
      answer_en: full.answer_en,
      answer_ar: full.answer_ar
    });

    setOpenModal(true);
  };

  const handleOpenModel = () => {
  setFaqForm(DEFAULT_FAQ_VALUES);   // reset first
  setOpenModal(true);
};

  const handleModalClose = () => {
    setOpenModal(false);
  };

  const handleSubmit = async (form: FaqFormValues) => {
    try {
      const action = faqForm.id
        ? updateFaq({ id: faqForm.id, data: form })
        : addFaq(form);

      const res = await action.unwrap();

      showToast('success', res.message);
      refetch();
      setFaqForm(DEFAULT_FAQ_VALUES)
      handleModalClose();
    } catch (err: any) {
      console.error('FAQ Submit Error:', err);
      showToast('error', err?.data?.message || t('somethingWentWrong'));
      handleModalClose();
    }
  };

  const handleDeleteClick = (item: any) => {
    setDeleteTarget({
      id: item.id,
      question: item.title
    });
    setOpenAlert(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      const res = await deleteFaq(deleteTarget.id).unwrap();
      showToast('success', res.message);
      refetch();
    } catch {
      showToast('error', t('deleteFailed'));
    } finally {
      setOpenAlert(false);
      setDeleteTarget(null);
    }
  };
  if (isLoading) {
    return <Loader />;
  }

  /* ===================== RENDER ===================== */

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t('faq')}
          buttonLabel={t('addNew')}
          startIcon={<PageIcons.Add />}
          onButtonClick={handleOpenModel}
        />
      </PageTitleWrapper>

      <Box sx={{ height: 'calc(100vh - 180px)', overflowY: 'auto', p: 2 }}>
        <Container maxWidth="xl">
          <>
        
          <Card sx={{ minHeight: 500 }}>
            {faqList?.length === 0?(
              <>
              <NoDataFound />
              </>
            ):(
              <>
                  <Accordions
              items={paginatedfaqList}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
              </>
            )
            }
        
          </Card>
                  <Paginations
                          page={page}
                          totalItems={faqList.length}
                          itemsPerPage={ITEMS_PER_PAGE}
                          onChange={setPage}
                        />
                          </>
        </Container>
      </Box>

      <DialogForm
        key={`${openModal}-${faqForm.id ?? 'new'}`}
        open={openModal}
        title={faqForm.id ? t('editFaq') : t('addNew')}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        initialValues={faqForm}
      />

      <CommonDialog
        open={openAlert}
        onClose={() => setOpenAlert(false)}
        title={t('deleteConform')}
        content={deleteTarget?.question}
        onConfirm={confirmDelete}
        confirmText={t('Confirm')}
        cancelText={t('Cancel')}
      />
    </>
  );
};

export default FaqsPage;
