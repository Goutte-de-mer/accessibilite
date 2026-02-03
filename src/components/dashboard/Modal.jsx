import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Sélecteur CSS : tous les éléments qui peuvent recevoir le focus (boutons, liens, inputs, etc.)
const focusables = "button, [href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])";

const Modal = ({ isOpen, setIsOpen }) => {
  const dialogRef = useRef(null);
  const [errors, setErrors] = useState({ name: "", date: "" });

  useEffect(() => {
    if (!isOpen) setErrors({ name: "", date: "" });
  }, [isOpen]);

  // --- Fermeture avec Échap ---
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, setIsOpen]);

  // --- Focus trap ---
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;

    const el = dialogRef.current;
    // Liste des éléments focusables dans la modale (non désactivés et visibles)
    const nodes = [...el.querySelectorAll(focusables)].filter((n) => !n.disabled && n.offsetParent);
    // À l'ouverture : focus sur le premier (bouton Fermer)
    if (nodes.length) nodes[0].focus();

    const onTab = (e) => {
      if (e.key !== "Tab" || !nodes.length) return;
      // Index de l'élément actuellement focusé dans la liste (ou -1 s'il est en dehors)
      const i = nodes.indexOf(document.activeElement);
      // Cas où on doit "boucler" : focus hors modale OU premier + Shift+Tab OU dernier + Tab
      if (i < 0 || (e.shiftKey && i === 0) || (!e.shiftKey && i === nodes.length - 1)) {
        e.preventDefault(); // empêche le Tab d'envoyer le focus ailleurs
        nodes[e.shiftKey ? nodes.length - 1 : 0].focus(); // dernier si Shift+Tab, sinon premier
      }
    };

    el.addEventListener("keydown", onTab);
    return () => el.removeEventListener("keydown", onTab);
  }, [isOpen]);

  return (
    <div
      className={`opa fixed inset-0 z-50 flex items-end justify-center bg-black/50 transition-opacity sm:items-center ${isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      role="dialog"
    >
      <div
        ref={dialogRef}
        className={`relative w-[480px] rounded-2xl bg-white p-8 shadow-2xl transition ${isOpen ? "scale-100" : "scale-90"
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

        <form
          className="text-anthracite mb-6 space-y-4"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const name = e.target.name?.value?.trim();
            const date = e.target.date?.value;
            const newErrors = {};
            if (!name) newErrors.name = "Le nom de l’évènement est obligatoire.";
            if (!date) newErrors.date = "La date est obligatoire.";
            setErrors(newErrors);
            if (Object.keys(newErrors).length === 0) {
              e.target.reset();
              setErrors({ name: "", date: "" });
              setIsOpen(false);
            }
          }}
        >
          <div>
            <label htmlFor="name" className="mb-1 block text-sm">
              Nom de l’évènement <span className="text-slate-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Ex : Soirée étudiante"
              required
              aria-required="true"
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={!!errors.name}
              className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm placeholder:text-slate-400"
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="date" className="mb-1 block text-sm">
              Date <span className="text-slate-500">*</span>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              required
              aria-required="true"
              aria-describedby={errors.date ? "date-error" : undefined}
              aria-invalid={!!errors.date}
              className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4"
            />
            {errors.date && (
              <p id="date-error" role="alert" className="mt-1 text-sm text-red-600">
                {errors.date}
              </p>
            )}
          </div>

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
