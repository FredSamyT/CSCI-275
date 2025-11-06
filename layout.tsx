// src/app/layout.tsx
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { PatientProvider } from "@/context/PatientContext";
import Chatbot from "@/components/Chatbot";

export const metadata = {
  title: "ClinicFlow",
  description: "Clinic management app for CSCI-275",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <PatientProvider>
            {children}
            <Chatbot />
          </PatientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}