import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar.jsx";
import StatusList from "./components/StatusList.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AddContactPage from "./pages/AddContactPage.jsx";
import CreateGroupPage from "./pages/CreateGroupPage.jsx";
import GroupPage from "./pages/GroupPage.jsx";

import { useAuthStore } from "./store/useAuthStore.js";
import { useThemeStore } from "./store/useThemeStore.js";

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const { theme } = useThemeStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Apply the theme on <html> so portaled UI (dialogs, toasts) is themed too
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (isCheckingAuth && !authUser)
    return (
      <div className="flex h-dvh items-center justify-center" data-theme={theme}>
        <Loader className="size-8 animate-spin text-primary" />
      </div>
    );

  return (
    <div data-theme={theme}>
      <Navbar />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "var(--color-base-100)",
            color: "var(--color-base-content)",
            border: "1px solid var(--color-base-300)",
            fontSize: "0.9rem",
          },
        }}
      />
      <Routes>
        <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
        <Route path="/add-contact" element={authUser ? <AddContactPage /> : <Navigate to="/login" />} />
        <Route path="/create-group" element={authUser ? <CreateGroupPage /> : <Navigate to="/login" />} />
        <Route path="/groups" element={authUser ? <GroupPage /> : <Navigate to="/login" />} />
        <Route path="/status" element={authUser ? <StatusList /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  );
};

export default App;
