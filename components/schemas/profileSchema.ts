import * as yup from "yup";

export const profileSchema = yup.object({
  name: yup.string().trim().required("Name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  location: yup.string().required("Location is required"),
  position: yup.string().required("Position is required"),
  bio: yup.string().required("Bio is required"),
});

export type ProfileFormData = yup.InferType<typeof profileSchema>;