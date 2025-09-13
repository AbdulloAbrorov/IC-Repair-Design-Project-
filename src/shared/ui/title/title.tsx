
import clsx from "clsx";

 interface Titles{
    title:string;
    img:string;
    variant:"white" | "black"
}


export const Title=({title, img, variant}:Titles)=>{

    const tileClass=clsx(
         'text-[22px] lg:text-[20px] leading-[136%] font-yeseva font-normal uppercase text-center ',
        {
            'text-main':variant==="white",
            'text-title':variant==="black",

        }

    );
    return(

<div className="flex flex-col justify-center gap-[20px]">
    <h2 className={tileClass} >{title}</h2>
    <div className=" flex justify-center items-center gap-[10px] ">
       <span className="w-[32px] h-[1.54px] rounded-[30px] bg-secondary1 block"></span>
        <img src={img} alt={title} />
        <span className="w-[32px] h-[2px] rounded-[30px] bg-secondary1 block"></span>
    </div>
</div>
    )

}