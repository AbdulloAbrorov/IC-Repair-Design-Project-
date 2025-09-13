import { Buttons } from "../../shared/ui/buttons/Button";
import { api } from "../../shared/config/axios/axios";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from "../../shared/ui/inputs/input";
import { questionFormDate } from "./constants";
import type { QuestionForms} from "./type";
import { useForm } from "react-hook-form";
import {toast} from "react-toastify"
import { Schema } from "./schema";


export const QuestionForm = () => {

  const {
      register,
      handleSubmit,
      reset,
      formState: { errors, isValid },
    } = useForm<QuestionForms>({
      resolver: yupResolver(Schema),
      defaultValues: questionFormDate,
      mode: "onChange",
    });
  
    const submit = async (data: QuestionForms) => {
      try {
        const response = await api.post("/posts", {
          name: data.name,
          phone: data.phone,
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


  return (
    <div className=" flex flex-col items-center bg-bg-block  lg:max-w-[883px] mx-auto lg:py-[34px] lg:px-[180px] lg:absolute top-[-245px]">
      <h2 className="font-yeseva text-[20px] text-main leading-[139%] text-center uppercase">
        have any questions?
      </h2>
      <form  onSubmit={handleSubmit(submit)} action="" className="flex flex-col item lg:items-center lg:mt-[45px] ">
        <div className="lg:flex gap-[58px] lg:max-w-[520px]">
          <Input
          type="text"
            title="Name"
            placeholder="What is your name:"
            variant="secondary"
            newVariant="newGrey"
           registration={register("name")}
            error={errors.name}
          />
          <Input
          type="number"
            title="Phone"
            placeholder="Your phone number:"
            variant="secondary"
            newVariant="newGrey"
           registration={register("phone")}
            error={errors.phone}
          />
        </div>
        <Input
          type="text"
          title="Question"
          placeholder="I want to know:"
          variant="secondary"
          newVariant="newGrey"
          className="lg:w-[520px] lg:mt-[48px]"
          registration={register("message")}
          error={errors.message}

        />

        <div className="flex items-center  gap-[9px] mt-[25px] lg:mt-[50px] relative">
          <input
            type="checkbox"
            className="accent-secondary1 w-[18px] h-[18px] "
            {...register("agree")}
          />
          <label
            htmlFor=""
            className="font-norma font-nunito text-[14px] leading-[164%] text-main  "
          >
            I agree to the processing of personal data
          </label>
           {errors.agree?.message && (
              <p className="text-red-500 text-sm absolute left-0 bottom-[-30px] ">
                {errors.agree.message}
              </p>
            )}
        </div>
        <div className="mt-[65px]">
          <Buttons variant="submit"  type="submit" title="SUBMIT" disabled={!isValid}/>
        </div>
      </form>
    </div>
  );
};
 