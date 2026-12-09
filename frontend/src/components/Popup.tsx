import { X } from "lucide-react";

interface PopupProps {
  onClose: () => void;
  title: string,
  children: React.ReactNode;
}

export default function Popup(props: PopupProps) {
  return (
    <>
      <div className="fixed z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neutral-950 border border-neutral-600 min-w-50 flex flex-col gap-2">
        <div className="flex justify-between">
          <p className="text-xl font-bold p-2">{props.title}</p>
          <button
            className="hover:cursor-pointer p-2 hover:bg-green-700"
            onClick={props.onClose}
          >
            <X size={22} />
          </button>
        </div>
        <div className="p-2">{props.children}</div>
      </div>
      <div className="fixed inset-0 z-10 bg-black/60"></div>
    </>
  );
}
