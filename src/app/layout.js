import "./globals.css";

export const metadata = {
  title: "ApartmentHub | Smart Apartment Management",
  description:
    "Discover apartments, manage residential communities and find nearby services with ApartmentHub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
