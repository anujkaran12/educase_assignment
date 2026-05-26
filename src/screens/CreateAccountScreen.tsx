import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FloatingInput } from "../components/FloatingInput";

export const CreateAccountScreen = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agency, setAgency] = useState("");

  const inputFields = [
    {
      placeholder: "Enter full name",
      label: "Full Name",
      value: fullName,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setFullName(e.target.value),
      mandatory: true,
    },
    {
      placeholder: "Enter phone number",
      label: "Phone number",
      value: phoneNumber,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setPhoneNumber(e.target.value),
      mandatory: true,
    },
    {
      placeholder: "Enter email Address",
      label: "Email address",
      value: email,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setEmail(e.target.value),
      mandatory: true,
    },
    {
      placeholder: "Enter password",
      label: "Password",
      value: password,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setPassword(e.target.value),
      mandatory: true,
    },
    {
      placeholder: "Enter company name",
      label: "Company name",
      value: companyName,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setCompanyName(e.target.value),
    },
  ];
  const isCreateAccountDisabled =
    !fullName.trim() ||
    !phoneNumber.trim() ||
    !email.trim() ||
    !password.trim() ||
    !agency;

  return (
    <div className="flex flex-col justify-between h-full gap-8 px-5 py-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-left text-[#1D2226] normal-case font-medium text-[24px]/[30px] mb-2.5">
          Create your <br /> PopX account
        </h1>

        <div className="flex flex-col w-full gap-6">
          {inputFields.map((val, idx) => (
            <FloatingInput
              key={idx}
              label={val.label}
              placeholder={val.placeholder}
              value={val.value}
              onChange={val.onChange}
              mandatory={val.mandatory}
            />
          ))}
        </div>
        <div>
          <p className="mb-2 text-xs font-medium text-[#1D2226]">
            Are you an Agency?<span className="text-[#DD4A3D]">*</span>
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                id="yes"
                name="agency"
                value="yes"
                checked={agency === "yes"}
                onChange={(e) => setAgency(e.target.value)}
                className="w-5 h-5 accent-[#642AF5]"
              />

              <label htmlFor="yes" className="text-xs">
                Yes
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="radio"
                id="no"
                name="agency"
                value="no"
                checked={agency === "no"}
                onChange={(e) => setAgency(e.target.value)}
                className="w-5 h-5 accent-[#642AF5]"
              />

              <label htmlFor="no" className="text-xs">
                No
              </label>
            </div>
          </div>
        </div>
      </div>
      <button
        className="rounded-md bg-[#6C25FF] p-2.5 text-sm font-normal text-white disabled:bg-[#CBCBCB]"
        disabled={isCreateAccountDisabled}
        onClick={() => navigate("/profile")}
      >
        Create Account
      </button>
    </div>
  );
};
