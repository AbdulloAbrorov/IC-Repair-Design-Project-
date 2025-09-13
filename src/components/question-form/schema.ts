import * as yup from "yup";

export const Schema = yup.object().shape({
  name:yup.string().required("Name is required"),
   phone:yup.string().required("Phone is required"),
  message:yup.string().required("Message  is required"),
  agree:yup.bool().oneOf([true], "You must accept the terms").required("You must accept the terms"),
});

