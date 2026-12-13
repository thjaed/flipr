import clsx from "clsx";
import { X } from "lucide-react";

interface FlyoutProps {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Flyout(props: FlyoutProps) {
  return (
    <>
      <div
        className={clsx(
          "w-0 overflow-hidden transition-[width] border-l border-neutral-900 bg-neutral-950 flex flex-col",
          props.open && "w-120 h-screen",
          !props.open && "border-none h-0",
        )}
      >
        <div className="w-120 p-4 flex h-full flex-col gap-4">
          <div className="relative flex items-center justify-center">
            <p className="font-bold">{props.title}</p>
            <button
              onClick={props.onClose}
              className="absolute right-0 transition-colors hover:cursor-pointer hover:bg-neutral-800 rounded-md"
            >
              <X size={32} strokeWidth={1.5} />
            </button>
          </div>
          <div className="h-full min-h-0">{props.children}</div>
        </div>
      </div>
    </>
  );
}
