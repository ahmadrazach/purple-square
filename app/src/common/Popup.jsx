import { Cross } from "icons";
import { useEffect } from "react";

export default function Popup({ open, onClose, children }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);
  return (
    <>
      {open ? (
        <div className="fixed top-0 left-0 h-screen w-screen bg-[#02071A99] flex items-center justify-center z-10">
          <div className="bg-white rounded-[32px] p-12 relative max-w-xl w-full">
            <div
              className="absolute top-5 right-5 cursor-pointer"
              onClick={() => onClose()}
            >
              <Cross />
            </div>
            {children}
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
}
