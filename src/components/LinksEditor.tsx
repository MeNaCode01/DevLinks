"use client";

import { createLink, deleteLink } from "@/actions/links";
import SubmitButton from "./SubmitButton";

type Link = {
  id: string;
  title: string;
  url: string;
};

type Props = {
  links: Link[];
  className?: string;
};

export default function LinksEditor({ links, className }: Props) {
  return (
    <div className={`panel-dark space-y-5 p-6 ${className ?? ""}`}>
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-white">Links</h2>
        <p className="text-sm text-white/60">
          Add and manage the links shown on your profile.
        </p>
      </div>

      <form action={createLink} className="flex flex-col gap-3 md:flex-row">
        <input name="title" placeholder="Title" className="field-dark flex-1" />

        <input name="url" placeholder="URL" className="field-dark flex-1" />

        {/* <button type="submit" className="button-primary-dark md:self-start">
          Add
        </button> */}
        <SubmitButton text="Add" className="w-auto md:self-start" />
      </form>

      <div className="space-y-2">
        {links.map((link) => (
          <div
            key={link.id}
            className="flex flex-col gap-3 rounded-xl border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between"
          >
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="break-all text-emerald-300 underline decoration-emerald-400/40 underline-offset-4"
            >
              {link.title}
            </a>

            <form action={deleteLink}>
              <input type="hidden" name="linkId" value={link.id} />
              <button
                type="submit"
                className="cursor-pointer text-sm font-medium text-red-300 transition hover:text-red-200"
              >
                Delete
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
