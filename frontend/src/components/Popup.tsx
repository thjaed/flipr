interface PopupProps {
  onClose: () => void;
  children: React.ReactNode;
}

export default function Popup(props: PopupProps) {
  return (
    <>
      <div className="fixed z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white min-w-50 p-2 flex flex-col gap-2">
        <div className="flex justify-end">
          <button
            className="bg-gray-300 p-1 hover:cursor-pointer"
            onClick={props.onClose}
          >
            X
          </button>
        </div>
        <div>{props.children}</div>
      </div>
      <div className="fixed inset-0 z-10 bg-black/60"></div>
    </>
  );
}
