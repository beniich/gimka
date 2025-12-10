import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import AuthPage from "./pages/AuthPage";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import MembersPage from "./pages/dashboard/MembersPage";
import SchedulePage from "./pages/dashboard/SchedulePage";
import PaymentsPage from "./pages/dashboard/PaymentsPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";
import AIAssistant from "./pages/dashboard/AIAssistant";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

import CheckoutPage from "./pages/CheckoutPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import SettingsPage from "./pages/dashboard/SettingsPage";

import { AppProvider } from "./contexts/AppContext";

const App = () => (
  <AppProvider>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHome />} />
                <Route path="members" element={<MembersPage />} />
                <Route path="schedule" element={<SchedulePage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="ai-assistant" element={<AIAssistant />} />
                <Route path="classes" element={<SchedulePage />} />
                <Route path="gallery" element={<MembersPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </AppProvider>
);

export default App;
