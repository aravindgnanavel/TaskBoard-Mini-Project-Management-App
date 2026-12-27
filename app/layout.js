import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TaskProvider } from "../components/TaskProvider"; // 1. Import

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "TaskBoard – Mini Project Management App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} bg-slate-50 text-slate-900`}>
        {/* 2. Wrap children with TaskProvider */}
        <TaskProvider>{children}</TaskProvider>
      </body>
    </html>
  );
}