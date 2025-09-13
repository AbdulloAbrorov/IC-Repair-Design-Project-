


export const Navigation = () => {
  const links:string[] = ["HOME","PROJECTS", "MEASUREMENT", "TEAM",  "REVIEWS", "CONTACTS"]


  return (
    <div className="flex items-center gap-[47px]">
      {links.map((item, index) => (
        <button
          key={index}
          className="text-[11px] leading-[100%] transition-all duration-300 text-main hover:text-secondary1 hover:scale-[1.1] first:text-secondary1 "
        >
          {item}

        </button>
      ))}
    </div>
  );
};
