import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIsActive } from "../../../shared/config/funk-is-active/isActive";
import { Buttons } from "../../../shared/ui/buttons/Button";
import { Input } from "../../../shared/ui/inputs/input";
import { api } from "../../../shared/config/axios/axios";
import { Schema } from "./schema";
import { registerFormDate } from "./constants";
import type { RegisterForms } from "./type";

export const RegisterForm = () => {
  const isActive = useIsActive();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<RegisterForms>({
    resolver: yupResolver(Schema),
    defaultValues: registerFormDate,
    mode: "onChange",
  });

  const submit = async (data: RegisterForms) => {
    try {
      const response = await api.post("/posts", {
        name: data.name,
        phone: data.phone,
      });

      console.log("Fake response:", response.data);
      localStorage.setItem("token", "fake-jwt-token");
      toast.success("Thank you! We will contact you soon");
      reset();
    } catch (error: any) {
      toast.error(error.message || "Submission failed!");
    }
  };

  return (
    <div className="relative lg:mt-[90px]">
      <form action=" " onSubmit={handleSubmit(submit)}>
        <div className="lg:max-w-[770px] lg:flex gap-[57px] ">
          <Input
            type="text"
            title="Name"
            placeholder="What is your name:"
            newVariant="grey"
            registration={register("name")}
            error={errors.name}
          />
          <Input
            type="tel"
            title="Phone"
            placeholder="Your phone number:"
            newVariant="grey"
             registration={register("phone")}
             error={errors.phone}
          />

          {!isActive && (
            <div className="flex items-center gap-[9px] mt-[25px] relative">
              <input
                type="checkbox"
                className="accent-secondary1 w-[18px] h-[18px] "
                {...register("agree")}
              />
              <label
                htmlFor=""
                className="font-norma font-nunito text-[14px] leading-[164%] text-main lg:text-title "

              >
                I agree to the processing of personal data
              </label> 
               {errors.agree?.message && (
              <p className="text-red-500 text-sm absolute  bottom-[-20px] ">
                {errors.agree.message}
              </p>
            )}
            </div>
          )}

          <div className=" bottom-[-25px] lg:bottom-auto relative">
            <Buttons type="submit" title="SUBMIT" variant="submit" disabled={!isValid} />
          </div>
        </div>
        {isActive && (
          <div className="flex items-center lg:justify-center gap-[9px] mt-[25px]">
            <input
              type="checkbox"
              className="accent-secondary1 w-[18px] h-[18px] "
               {...register("agree")}
            />
            <label
              htmlFor=""
              className="font-norma font-nunito text-[14px] leading-[164%] text-main lg:text-title "
            >
              I agree to the processing of personal data
            </label>
             {errors.agree?.message && (
              <p className="text-red-500 text-sm absolute  bottom-[-20px] ">
                {errors.agree.message}
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  );
};
