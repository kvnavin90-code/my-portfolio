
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
  metadataBase: new URL("https://navin-kv-portfolio.vercel.app"),
  title: {
    default: "Navin KV | Senior Industrial Automation & IIoT Engineer",
    template: "%s | Navin KV",
  },
  description:
    "Industrial Automation & IIoT Engineer with 11+ years of experience knowledge in Siemens, Allen-Bradley, and Mitsubishi PLC systems, servo motion control, SCADA, and full-stack OT/IT web solutions.",
  keywords: [
    "Industrial Automation Engineer",
    "PLC Programmer",
    "Siemens S7-1500",
    "TIA Portal",
    "Simatic Manager",
    "Allen-Bradley Studio 5000",
    "Allen-Bradley RS Logix 5000",
    "HMI",
    "IIoT Solutions Architect",
    "Web App Development",
    "Mobile App Development",
    "Node.js",
    "React",
    "Next.js",
    "Node-RED",
    "Critical Systems Mobile Alert",
    "Plant Operations Live Dashboard",
    "Navin KV",
  ],
  openGraph: {
    title: "Navin KV | Senior Industrial Automation & IIoT Engineer",
    description:
      "Bridging factory-floor PLC/servo control with real-time IIoT dashboards and web applications. 11+ years of manufacturing automation experience.",
    url: "https://navin-kv-portfolio.vercel.app",
    siteName: "Navin KV Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navin KV | Senior Industrial Automation & IIoT Engineer",
    description:
      "11+ years of experience knowledge in PLC programming, servo motion control, SCADA, and OT/IT IIoT solutions.",
  },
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
