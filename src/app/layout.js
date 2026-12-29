import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "ApartmentHub - Smart Apartment Management",
  description:
    "Manage apartments, residents, maintenance, payments and local services with ApartmentHub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
