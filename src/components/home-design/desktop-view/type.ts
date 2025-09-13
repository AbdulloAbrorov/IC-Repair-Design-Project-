export interface DesktopViewProps {
  navigate: { id: number; title: string }[];
  selectedId: number;
  setSelectedId: (id: number) => void;
  selectedImages: any;
}