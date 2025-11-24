import { AuthProvider } from "@/AuthProvider";
import Header from "./components/Header";
import ChatBot from "./components/ChatBot";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <AuthProvider>
          <Header />
          <main className="pt-28">{children}</main>

          {/* Chatbot */}
          <ChatBot />
        </AuthProvider>
      </body>
    </html>
  );
}
