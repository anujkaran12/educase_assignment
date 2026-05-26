import { Navigate, Route, Routes } from "react-router-dom";

import "./App.css";
import { LandingScreen } from "./screens/LandingScreen";
import { LoginScreen } from "./screens/LoginScreen";
import { CreateAccountScreen } from "./screens/CreateAccountScreen";
import { ProfileScreen } from "./screens/ProfileScreen";

function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-white p-4">
      <div className="h-full w-[375px] bg-[#F7F8F9]">
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<CreateAccountScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
