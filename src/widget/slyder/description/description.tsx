import { Text } from "../../../shared/ui/text/text";

interface DescriptionProps {
  headText: string | undefined;
  titles: string | null | undefined;
}

export const Description = ({ titles, headText }: DescriptionProps) => {
  return (
    <div className="flex flex-col items-start gap-[11px] lg:gap-[9px] ">
      <Text title3={headText} />
      <Text title={titles} className="text-main leading-[136%]" />
    </div>
  );
};
