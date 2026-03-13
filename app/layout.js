import { Pacifico, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Happy Birthday",
  description: "A magical birthday celebration",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pacifico.variable} ${greatVibes.variable} ${poppins.variable}`}>
      <body className="antialiased min-h-screen bg-pastelBg text-foreground">
        {children}
      </body>
    </html>
  );
}
