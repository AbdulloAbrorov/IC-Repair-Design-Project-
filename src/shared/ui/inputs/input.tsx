import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import clsx from "clsx"

interface InputsLabel {
  variant?: "primary" | "secondary" ;
  newVariant?: "white" | "grey" | "newGrey";
  type?: string
  className?: string
  title?: string
  placeholder?: string
  registration?:UseFormRegisterReturn;
   error?:FieldError;
}

export const Input = ({
  variant = "primary",
  newVariant = "grey",
  type = "text",
  className,
  title,
  placeholder,
  registration,
  error,
}: InputsLabel) => {

  const LabelClass = clsx(
    "font-normal font-nunito text-[13px] leading-[164%]",
    {
      "text-[#FFFFFF80] lg:text-[#36363680]": variant === "primary",
      "text-[#FFFFFF80]": variant === "secondary",
    

    }
  )


  const InputClass = clsx(
    " w-full h-full font-nunito text-[14px] leading-[164%] placeholder:text-[14px] pb-[3px] ",
    {
 
      "  text-main border-b border-[#ffffffe0]  placeholder:text-main  lg:text-text  lg:border-[#3636364D] lg:placeholder:text-text":
        newVariant === "grey",
         "  text-main border-b border-[#ffffffe0]  placeholder:text-main":
        newVariant === "newGrey",
     
    }
  )

  return (
    <div 
      className={clsx(
        `flex flex-col  w-[340px] h-[45px] lg:w-[408px] lg:h-[50px]  mt-[62px] lg:mt-0 ${className} `
     
      )}
    >
      {title && <label className={LabelClass}>{title}</label>}
      <input type={type} className={InputClass} placeholder={placeholder} {...registration} />
      {error && <p className="text-red-500 text-sm mt-[5px]">{error.message}</p>}
    </div>
  )
}