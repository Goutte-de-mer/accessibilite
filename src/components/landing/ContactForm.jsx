"use client";
import React, { useState } from "react";

const ContactForm = () => {
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();
    const newErrors = {};
    if (!name) newErrors.name = "Le nom est obligatoire.";
    if (!email) newErrors.email = "L’email est obligatoire.";
    if (!message) newErrors.message = "Le message est obligatoire.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      e.target.reset();
      setErrors({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name" className="text-anthracite ml-1">
            Nom <span className="text-slate-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Votre nom"
            required
            aria-required="true"
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-anthracite ml-1">
            Email <span className="text-slate-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Entrez votre email"
            required
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 placeholder:text-sm"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="text-anthracite ml-1">
            Message <span className="text-slate-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Rédigez votre message ici ..."
            rows={4}
            required
            aria-required="true"
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={!!errors.message}
            className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 placeholder:text-sm"
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1 text-sm text-red-600">
              {errors.message}
            </p>
          )}
        </div>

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
