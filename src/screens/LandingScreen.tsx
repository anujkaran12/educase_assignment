import { useNavigate } from "react-router-dom";

export const LandingScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-full w-full flex-col justify-end gap-8 px-5 py-10">
      <div className="w-3/5">
        <h1 className="text-left text-[#1D2226] normal-case font-semibold text-[24px]/[17px] mb-2.5">
          Welcome to PopX
        </h1>
        <p className="text-sm font-medium text-[#1D2226] opacity-45">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      <footer className="flex flex-col w-full gap-3">
        <button
          className="rounded-md bg-[#6C25FF] p-2.5 text-sm font-normal text-white"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>
        <button
          className="rounded-md bg-[#6C25FF4B] p-2.5 text-sm font-normal text-[#1D2226]"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </footer>
    </div>
  );
};
