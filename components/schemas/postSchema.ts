import * as yup from "yup";

export const postSchema = yup.object({
  title: yup
    .string()
    .required("Title is required")
    .min(5, "Title must be at least 5 characters")
    .max(100, "Title cannot exceed 100 characters"),

  body: yup
    .string()
    .required("Description is required")
    .min(20, "Description must be at least 20 characters"),

  author: yup
    .string()
    .required("Author name is required")
    .min(3, "Author name must be at least 3 characters"),

  date: yup
    .string()
    .required("Publish date is required"),
});

export type PostFormValues = yup.InferType<typeof postSchema>;