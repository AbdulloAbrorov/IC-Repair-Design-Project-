import type { ReactNode } from "react";
import clsx from "clsx";


interface ButtonsProps {
  title?: string;
  variant?: 'primary' | 'call' | 'calculate' | 'outlet' | 'btn-mobi' | 'btn-slider' | 'submit'| 'forms-btn'| "the-call"
  children?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset"; 
 disabled?: boolean;
}

export const Buttons = ({ title, type = "button", variant = 'call', onClick, children, disabled}: ButtonsProps) => {
  const buttonClass = clsx(
    'font-nunito font-normal text-[11px] text-center leading-none uppercase duration-300 ease-in hover:scale-110',
    'bg-secondary1 text-main',
    {
      'w-[161px] h-[37px] shadow-[0_5px_15px_rgba(227,184,115,0.2)]': variant === 'call',
      'w-[338.61px] h-[51px]': variant === 'calculate',
      'w-[338.61px] h-[51px] bg-transparent border border-main': variant === 'outlet',
      'btn btn-circle w-[36px] h-[36px] rounded-full bg-secondary1 flex justify-center items-center': variant === 'btn-mobi',
      'bg-transparent': variant === 'btn-slider',
      'text-[15px] lg:text-[18px] w-[220px] h-[40px] lg:w-[270px] lg:h-[54px] leading-[139%] tracking-0':variant==="forms-btn",
          'text-[13px] w-[340px] h-[51px] lg:w-[200px] mt-[30px] lg:mt-0': variant === 'submit',
          'text-[13px] w-[213px] h-[51px]':variant==="the-call",
      'lg:rounded-sm lg:w-[207px] lg:h-[51px] lg:shadow-[0_5px_15px_rgba(227,184,115,0.3)]':
        variant === 'calculate' || variant === 'outlet',
    }
  );

  return (
    <button onClick={onClick} className={buttonClass}  type={type} disabled={disabled}>
      {title} {children}
    </button>
  );
};

