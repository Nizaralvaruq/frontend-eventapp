import React, { ReactNode } from "react";
import { X } from "lucide-react";
interface Props {
  isOpen: Boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const ModelDialog = ({ isOpen, onClose, title, children }: Props) => {
  if (!isOpen) return null ;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
        <h2 className="text-xl font-semibold">{title}</h2>

        <button
          onClick={onClose}
          type="button"
          className="text-2xl text-gray-400 hover:text-gray-600"
        >
          <X />
        </button>
      </div>
      {/*content*/}
      <div className="p-5">{children}</div>
    </div>
    </div>
  );
};

export default ModelDialog;
