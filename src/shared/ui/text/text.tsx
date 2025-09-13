interface TypeText {
  title?: string | null;
  title3?:string;
  className?:string;
  variant?: "primary" | "secondary" | "muted" | "highlight" | "caption";
}
export const Text = ({ title, title3, className, variant = "secondary" }: TypeText) => {
  return( 
    <>
      <p className={`font-nunito font-normal text-[11px] loading-[158%]  text-center text-main lg:text-[14px] lg:loading-[191%] ${className}`}> {title} </p>
       <h3 className="text-sm/[135%] lg:text-lg/[139%] uppercase font-yeseva font-normal text-secondary1">{title3}</h3>
    </>
  
  )
};


