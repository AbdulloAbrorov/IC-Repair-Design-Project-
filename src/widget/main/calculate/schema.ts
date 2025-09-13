import * as yup from "yup";

export const schema = yup.object().shape({
  area: yup.number().required(),
  repairType: yup.mixed<"cosmetic" | "major">().oneOf(["cosmetic","major"]).required(),
  materialQuality: yup.mixed<"economy" | "standard" | "premium">().oneOf(["economy","standard","premium"]).required(),
});