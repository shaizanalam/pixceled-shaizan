"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "@phosphor-icons/react";
import { CONTACT_OPTIONS, PROFILE } from "@/data/portfolio";

export function ContactForm({ idPrefix = "page" }: { idPrefix?: string }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) {
      setError(
        "Please fill in your first name, email, and a quick note about your build."
      );
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#fff7e6] px-box-sm p-6 space-y-4">
        <span className="inline-block bg-[#74c48c] border-2 border-[#15111f] px-2.5 py-0.5 ui-label font-bold text-[#15111f]">
          Quest logged
        </span>
        <h3 className="text-h3 text-[#15111f]">
          Thanks, {firstName}. Your note is ready.
        </h3>
        <p className="text-small text-[#15111f]/80 leading-relaxed">
          Got your message{topic ? ` (${topic})` : ""} from{" "}
          <span className="font-medium text-[#15111f]">{email}</span>. You can
          also reach me via{" "}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-medium text-[#15111f]"
          >
            github.com/{PROFILE.githubHandle}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="btn"
        >
          <span>Send another note ▸</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 m:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-first-name`}
            className="block ui-label text-[#15111f]/75 mb-1.5"
          >
            FIRST NAME
          </label>
          <input
            id={`${idPrefix}-first-name`}
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="px-input w-[calc(100%-6px)]"
          />
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}-last-name`}
            className="block ui-label text-[#15111f]/75 mb-1.5"
          >
            LAST NAME
          </label>
          <input
            id={`${idPrefix}-last-name`}
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="px-input w-[calc(100%-6px)]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="block ui-label text-[#15111f]/75 mb-1.5"
        >
          EMAIL
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-input w-[calc(100%-6px)]"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-need`}
          className="block ui-label text-[#15111f]/75 mb-1.5"
        >
          WHAT ARE WE BUILDING?
        </label>
        <select
          id={`${idPrefix}-need`}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="px-input w-[calc(100%-6px)]"
        >
          <option value="">Choose one (optional)</option>
          {CONTACT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-project`}
          className="block ui-label text-[#15111f]/75 mb-1.5"
        >
          YOUR BUILD OR IDEA
        </label>
        <textarea
          id={`${idPrefix}-project`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the web app, AI assistant, ESP32 prototype, or event..."
          className="px-input w-[calc(100%-6px)] placeholder:text-[#15111f]/45"
        />
      </div>

      {error && (
        <p className="text-small text-[#e14b3b]" role="alert">
          {error}
        </p>
      )}

      <div className="pt-2">
        <button type="submit" className="btn">
          <span>PRESS START ▸</span>
        </button>
      </div>
    </form>
  );
}

export function NewGameModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="newgame-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#15111f]/75 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <motion.div
            key="newgame-dialog"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[min(40rem,calc(100vw-2rem))] max-h-[90vh] overflow-y-auto bg-[#f3dfbc] px-box p-5 m:p-8 text-[#15111f]"
            role="dialog"
            aria-modal="true"
            aria-label="Start a collaboration"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="ui-label text-[#15111f]/65 block mb-1">
                  NEW QUEST
                </span>
                <h2 className="text-h3 text-[#15111f]">
                  Build something with {PROFILE.shortName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost !min-h-10 !px-3"
                aria-label="Close modal"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            <ContactForm idPrefix="modal" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
