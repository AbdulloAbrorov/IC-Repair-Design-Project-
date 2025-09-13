import ReactDom from "react-dom";
import { Buttons } from "../../../shared/ui/buttons/Button";
import { Input } from "../../../shared/ui/inputs/input";
import { api } from "../../../shared/config/axios/axios";
import { toast } from "react-toastify";
import type { RequestForm } from "./type";
import { formData } from "./constants";
import { Schema } from "./schema";
import closeIcon from "../../../shared/icon/close.png";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

interface FormProps {
  onClick: () => void;
}

export const AplicationForm = ({ onClick }: FormProps) => {
  const modal = document.getElementById("aplication-form")!;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<RequestForm>({
    resolver: yupResolver(Schema),
    defaultValues: formData,
    mode: "onChange",
  });

  const submit = async (data: RequestForm) => {
    try {
      const response = await api.post("/posts", {
        name: data.name,
        email: data.email,
        message: data.message,
       
        
      });

      console.log("Fake response:", response.data);
      localStorage.setItem("token", "fake-jwt-token");
      toast.success("Thank you! We will contact you soon");
      reset();
    } catch (error: any) {
      toast.error(error.message || "Submission failed!");
    }
  };

  const content = (
    <div className="bg-[rgba(255,255,255,0.7)] lg:w-full  h-full z-[100] fixed top-0 -[0] ">
      <div className="max-w-[506px] max-h-[509px] bg-bg-block px-[20px] py-[28px] shadow-[0px_30px_30px-0px] shadow-[#0000000D] absolute right-120 top-50 rounded-[5px]">
        <h2 className="font-nunito text-[18px] leading-[143%] text-center max-w-[250px] mx-auto text-main">
          Aplication
        </h2>

        <button
          onClick={onClick}
          className="bg-transparent absolute right-[5px] top-[5px]"
        >
          <img src={closeIcon} alt="" className="w-[40px] h-[40px]" />
        </button>

        <form onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col gap-[48px] mt-[40px]">
            <Input
            type="text"
              title="Name"
              placeholder="What is your name?"
              variant="secondary"
              newVariant="newGrey"
              registration={register("name")}
              error={errors.name}
            />
        
            <Input
            type="email"
              title="Email"
              placeholder="Your email"
              variant="secondary"
              newVariant="newGrey"
              registration={register("email")}
              error={errors.email}
            />

                <Input
            type="text"
              title="Message"
              placeholder=" i wont know"
              variant="secondary"
              newVariant="newGrey"
              registration={register("message")}
              error={errors.message}
            />
          </div>

          <div className="flex items-center gap-[9px] mt-[15px] relative">
            <input
              type="checkbox"
              className="accent-secondary1 w-[18px] h-[18px]"
              {...register("agree")}
            />
            <label className="font-nunito text-[14px] leading-[164%] text-main">
              I agree to the processing of personal data
            </label>
            {errors.agree?.message && (
              <p className="text-red-500 text-sm absolute left-0 bottom-[-20px] ">
                {errors.agree.message}
              </p>
            )}
          </div>

          <div className="mt-[35px] flex justify-end">
            <Buttons
              type="submit"
              title="Call the measurer"
              variant="the-call"
              disabled={!isValid}
            />
          </div>
        </form>
      </div>
    </div>
  );

  return ReactDom.createPortal(content, modal);
};
