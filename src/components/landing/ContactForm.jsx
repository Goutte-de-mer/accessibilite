import React from "react";

const ContactForm = () => {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      <form className="space-y-4">
        <label htmlFor="name" className="text-anthracite ml-1">
          Nom
        </label>
        <input
          id="name"
          type="text"
          placeholder="Votre nom"
          className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm"
        />
        <label htmlFor="email" className="text-anthracite ml-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Entrez votre email"
          className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm"
        />
        <label htmlFor="message" className="text-anthracite ml-1">
          Message
        </label>
        <textarea
          id="message"
          placeholder="Rédigez votre message ici ..."
          rows={4}
          className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 placeholder:text-sm"
        ></textarea>
        <button
          type="submit"
          className="flex h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white transition-shadow hover:shadow-md"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
