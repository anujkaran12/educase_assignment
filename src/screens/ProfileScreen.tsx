
import profileImg from "../assets/profile.png";
import { FaCamera } from "react-icons/fa";

export const ProfileScreen = () => {
  return (
    <div className="h-full flex flex-col">
      <header className="border border-[#00000007] bg-white p-4 shadow-[0px_3px_6px_#00000007]">
        <h1 className="text-[#1D2226]">Account Settings</h1>
      </header>

      <div className="py-6 flex flex-col gap-6 flex-1">
        <div className="flex items-start justify-start gap-2">
          <div className="relative w-fit px-4">
            <img
              src={profileImg}
              alt="profile"
              width={70}
              className="rounded-full object-cover"
            />

            <button
              className="
                absolute bottom-1 right-3
                translate-x-1 translate-y-1
                w-6 h-6 rounded-full
                bg-[#6C25FF]
                flex items-center justify-center
                shadow-md
              "
            >
              <FaCamera className="text-white text-[12px]" />
            </button>
          </div>

          <div>
            <h2 className="font-medium text-[#1D2226]">Marry Doe</h2>

            <p className="text-sm text-[#1D2226]">Marry@Gmail.Com</p>
          </div>
        </div>

        <div className="px-4">
          <p className="text-xs text-[#1D2226] font-medium leading-5">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        <div className="flex-1 border-y border-dashed border-[#CBCBCB]" />
      </div>
    </div>
  );
};
