import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export default function Input({ label, id, error, ...props }: InputProps) {
  return (
    <div className="rounded-3xl border border-mauve-700 h-12 relative group bg-[#ffffff15]">
      <input
        className="outline-none w-full h-full px-5"
        type="text"
        id={id}
        placeholder=" "
        {...props}
      />
      <label
        className="absolute top-2 left-5  group-has-focus:-translate-y-9 transition-transform space-x-7"
        htmlFor={id}
      >
        <span>{label}</span>
      </label>
      <span className="text-lg text-rose-500">{error}</span>
    </div>
  );
}
