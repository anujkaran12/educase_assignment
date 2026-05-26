import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FloatingInput } from "../components/FloatingInput";

export const LoginScreen = () => {
  const navigate = useNavigate();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const inputFields = [
    {
      placeholder: "Enter email address",
      label: "Email Address",
      value: loginEmail,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setLoginEmail(e.target.value),
    },
    {
      placeholder: "Enter password",
      label: "Password",
      value: loginPassword,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setLoginPassword(e.target.value),
    },
  ];

  return (
    <div className="flex flex-col justify-start gap-6 px-5 py-10">
      <div className="w-4/5">
        <h1 className="text-left text-[#1D2226] normal-case font-medium text-[24px]/[30px] mb-2.5">
          Sign in to your <br /> PopX account
        </h1>
        <p className="font-normal text-[#1D2226] opacity-50">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      <div className="flex flex-col w-full gap-4">
        {inputFields.map((val, idx) => (
          <FloatingInput
            key={idx}
            label={val.label}
            placeholder={val.placeholder}
            value={val.value}
            onChange={val.onChange}
          />
        ))}
        <button
          className="rounded-md bg-[#6C25FF] p-2.5 text-sm font-normal text-white disabled:bg-[#CBCBCB]"
          disabled={!loginEmail.trim() || !loginPassword.trim()}
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
};
