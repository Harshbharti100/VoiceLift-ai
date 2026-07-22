import "./globals.css";
import ToastProvider from "@/components/providers/ToastProvider";

export const metadata = {
  title: "VoiceLift AI",
  description: "Turn Customer Feedback Into Business Growth",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <ToastProvider />

        {children}

      </body>
    </html>
  );
}