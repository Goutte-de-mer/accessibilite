import { useEffect } from "react";
import { X } from "lucide-react";

const Modal = ({ isOpen, setIsOpen }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div
      className={`opa fixed inset-0 z-50 flex items-end justify-center bg-black/50 transition-opacity sm:items-center ${
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
      role="dialog"
    >
      <div
        className={`relative w-[480px] rounded-2xl bg-white p-8 shadow-2xl transition ${
          isOpen ? "scale-100" : "scale-90"
        }`}
      >
        <p className="mb-6">Ajouter un évènement</p>

        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 flex h-6 w-6 cursor-pointer items-center justify-center text-[#D5D5D5]"
          aria-label="Fermer"
        >
          <X size={22} className="text-anthracite" />
        </button>

        <form className="text-anthracite mb-6 space-y-4">
          <input
            type="text"
            id="name"
            aria-label="Nom de l'évènement"
            placeholder="Ex : Soirée étudiante"
            className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm placeholder:text-slate-400"
          />
          <input
            type="date"
            id="date"
            aria-label="Date de l'évènement"
            className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4"
          />

          <button
            type="submit"
            className="flex h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white transition-shadow hover:shadow-md"
          >
            Créer
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
