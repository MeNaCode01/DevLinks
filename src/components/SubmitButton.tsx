"use client";

import { useFormStatus } from "react-dom";

function SubmitButton({
  text,
  className,
  status = "Saving...",
}: {
  text: string;
  className?: string;
  status?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`button-primary-dark disabled:opacity-50 ${className}`}
    >
      {pending ? status : text}
    </button>
  );
}

export default SubmitButton;
