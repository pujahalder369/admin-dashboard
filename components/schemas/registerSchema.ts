import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup.string().required("Name is required").min(5, "Please enter a valid NAme").max(100, "Name cannot exceed 100 characters"),
  email: yup.string().required("Email is required").email("Please enter a valid email address"),
  password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
  confPassword: yup.string().required("confirmPassword is required").min(6, "Password must be at least 6 characters"),
});

export type RegisterFormData = yup.InferType<typeof registerSchema>;