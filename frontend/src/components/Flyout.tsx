import clsx from "clsx";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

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
          "sticky top-0 w-0 overflow-hidden transition-[width] border-l border-sidebar-border bg-sidebar flex flex-col",
          props.open && "w-120 h-screen",
          !props.open && "border-none h-0",
        )}
      >
        <div className="w-120 flex h-full flex-col gap-4">
          <div className="relative flex px-3 pt-3 items-center justify-center">
            <p className="font-bold text-md">{props.title}</p>
            <Button
              onClick={props.onClose}
              size="icon-lg"
              variant={"ghost"}
              className="absolute right-2"
            >
              <X className="size-5" strokeWidth={1.5} />
            </Button>
          </div>
          {props.open && (
            <div className="h-full px-4 pb-4 min-h-0">{props.children}</div>
          )}
        </div>
      </div>
    </>
  );
}
