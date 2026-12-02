
import { Geist, Geist_Mono, MonteCarlo} from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Tab from "@/components/tab";
import AnimatedLayout from "./animatedlayout";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montie = MonteCarlo({
  variable: "--font-montiecarlo",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "Navin's - Portfolio",
  description: "This is showcase of my portfolio",
};

export default function RootLayout({ children }) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${montie.variable} h-full antialiased`}
    >
      <body className="bg-[#0e101c] text-[#ffff] min-h-full flex flex-col">
         <Header/>
      
          {children}
  
          
         <Tab/>
        </body>
    </html>
  );
}
