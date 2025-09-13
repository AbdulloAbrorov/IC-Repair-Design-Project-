import * as yup from "yup";

export const Schema = yup.object().shape({
  userName: yup.string().required("Username is required"),
  phone: yup.string().min(4, "number phone is required").required("Password is required"),
  email:yup.string().min(9, "Email is required").required("Phone is required"),
  agree: yup.bool().oneOf([true], "You must accept the terms").required("You must accept the terms"),
});