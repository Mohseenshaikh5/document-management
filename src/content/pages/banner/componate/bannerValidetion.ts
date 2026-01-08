import * as Yup from "yup";

export interface BannerFormValues {
  title: string;
//   image: File;
  start_date: string;
  end_date: string;
  link: string;
  is_active: boolean;
}

export const bannerSchema: Yup.ObjectSchema<BannerFormValues> = Yup.object({
  title: Yup.string().required("Title is required"),

//   image: Yup.mixed<File>()
//     .required("Image is required")
//     .test(
//       "fileType",
//       "Only image files are allowed",
//       (value) => !!value && value.type.startsWith("image/")
//     ),

  start_date: Yup.string().required("Start date is required"),

  end_date: Yup.string()
    .required("End date is required")
    .test(
      "date-check",
      "End date must be after start date",
      function (value) {
        const { start_date } = this.parent as BannerFormValues;
        return !!value && value >= start_date;
      }
    ),

  link: Yup.string()
    .url("Enter a valid URL")
    .required("Link is required"),

  is_active: Yup.boolean().required(),
}).required();
