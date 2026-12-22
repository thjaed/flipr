import type { ReactNode } from "react";
import Popup from "./Popup";
import { Trash } from "lucide-react";

interface DeletePopupProps {
  title: string;
  buttonText: string;
  onDelete: () => void;
  onClose: () => void;
  children: ReactNode;
}

export default function DeletePopup(props: DeletePopupProps) {
  return (
    <Popup onClose={props.onClose} title={props.title}>
      <div className="flex flex-col gap-6">
        <div className="mx-auto flex items-center justify-center p-4 rounded-lg bg-muted">
            <Trash className="text-alert" size={70} strokeWidth={1} />
        </div>
        
        {props.children}

        <button
          className="w-full bg-alert mt-4 p-2 hover:cursor-pointer border border-transparent hover:border-white"
          onClick={props.onDelete}
        >
          {props.buttonText}
        </button>
      </div>
    </Popup>
  );
}
