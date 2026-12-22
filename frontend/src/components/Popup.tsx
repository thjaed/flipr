import { X } from "lucide-react";

interface PopupProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Popup(props: PopupProps) {
  return (
    <>
      <div className="fixed z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card border border-accent min-w-50 max-w-100 flex flex-col">
        <div className="flex justify-end">
          <button
            className="hover:cursor-pointer p-2 hover:bg-accent"
            onClick={props.onClose}
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-lg font-bold">{props.title}</p>
          <div className="p-6">{props.children}</div>
        </div>
      </div>
      <div className="fixed inset-0 z-10 bg-black/60"></div>
    </>
  );
}
