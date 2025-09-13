import * as yup from "yup";

export const Schema = yup.object().shape({
  name: yup.string().required("Username is required"),
   email: yup.string().email("Invalid email").required("Email is required"),
   message: yup.string(),
  agree: yup.boolean().oneOf([true], "You must accept the terms"),
});