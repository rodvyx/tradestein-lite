import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Auth from "./pages/Auth";
import Analytics from "./pages/Analytics";
import Calendar from "./pages/Calendar";
import Journal from "./pages/Journal";
import Dashboard from "./components/dashboard2/Dashboard";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import ResetPassword from "./pages/ResetPassword";
import Verified from "./pages/Verified";
import Landing from "./pages/Landing";
import Goals from "./pages/Goals";

import BottomNav from "./components/Layout/BottomNav";
import AnimatedPageWrapper from "./components/Layout/AnimatedPageWrapper";

function AppContent() {
  const location = useLocation();
  const [showLanding, setShowLanding] = useState(false);

  const hasDemoAccess =
    localStorage.getItem("tradestein_demo_access") === "true";

  useEffect(() => {
    const skip = ["/verified", "/reset-password", "/auth"];

    if (skip.includes(location.pathname)) return;

    if (!sessionStorage.getItem("hasSeenLanding")) {
      setShowLanding(true);
      sessionStorage.setItem("hasSeenLanding", "true");
    }
  }, [location.pathname]);

  if (showLanding && !["/verified", "/reset-password"].includes(location.pathname)) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center overflow-hidden">
        <Landing onFinish={() => setTimeout(() => setShowLanding(false), 200)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white flex flex-col transition-all duration-300">
      <AnimatePresence mode="wait">
        <AnimatedPageWrapper key={location.pathname}>
          <Routes location={location}>
            <Route
              path="/"
              element={
                hasDemoAccess ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />

            <Route path="/auth" element={<Auth />} />
            <Route path="/verified" element={<Verified />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route
              path="/dashboard"
              element={hasDemoAccess ? <Dashboard /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/analytics"
              element={hasDemoAccess ? <Analytics /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/calendar"
              element={hasDemoAccess ? <Calendar /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/journal"
              element={hasDemoAccess ? <Journal /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/settings"
              element={hasDemoAccess ? <Settings /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/profile"
              element={hasDemoAccess ? <Profile /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/goals"
              element={hasDemoAccess ? <Goals /> : <Navigate to="/auth" replace />}
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatedPageWrapper>
      </AnimatePresence>

      {hasDemoAccess &&
        !["/auth", "/verified", "/reset-password"].includes(location.pathname) && (
          <BottomNav />
        )}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}