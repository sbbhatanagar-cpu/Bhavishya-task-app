import { AuthProvider } from "../AuthContext";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "PrimeTrade.ai | Intelligent Task Workspace",
  description: "Next-gen AI workspace for traders and developers to manage tasks efficiently.",
  icons: {
    icon: "/icon.png?v=1",
    apple: "/apple-icon.png?v=1",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <AuthProvider>
          <Toaster 
            position="top-center" 
            reverseOrder={false}
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: '16px', 
                background: '#0F172A', 
                color: '#fff',
                fontSize: '14px',
                fontWeight: '600',
                padding: '12px 24px',
                border: '1px solid rgba(255,255,255,0.1)'
              },
              success: {
                iconTheme: {
                  primary: '#2563EB', 
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }} 
          /> 
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}