import React from "react";

interface IFloatingInputProps {
  placeholder?: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  mandatory?: boolean;
}

export const FloatingInput: React.FC<IFloatingInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  mandatory,
}) => {
  const inputId = `floating-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="relative">
      <input
        type="text"
        id={inputId}
        value={value}
        onChange={onChange}
        placeholder={placeholder ?? " "}
        className="
          peer block w-full rounded-md border border-[#CBCBCB]
          bg-transparent p-2.5 text-sm text-heading
          appearance-none outline-none
          focus:border-[#CBCBCB]
          focus:outline-none focus:ring-0

          placeholder:text-transparent
          focus:placeholder:text-[#919191]
        "
      />

      <label
        htmlFor={inputId}
        className="
          absolute left-2 top-1 z-10 origin-left
          bg-[#F7F8F9] px-2 text-sm font-normal
          text-[#6C25FF] duration-300

          -translate-y-4 scale-85

          peer-placeholder-shown:top-1/2
          peer-placeholder-shown:-translate-y-1/2
          peer-placeholder-shown:scale-100

          peer-focus:top-1
          peer-focus:-translate-y-4
          peer-focus:scale-85
        "
      >
        {label}
        {mandatory && <span className="text-[#DD4A3D]"> *</span>}
      </label>
    </div>
  );
};
