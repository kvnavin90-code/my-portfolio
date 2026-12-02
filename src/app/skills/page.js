import LogoLoop from '@/components/LogoLoop'
import React from 'react'
import {
  SiJavascript, SiNodedotjs, SiReact, SiNextdotjs,SiMysql,SiArduino,SiRaspberrypi,
  SiPython, SiFlutter, SiTailwindcss, SiSupabase,SiNodered,SiLinux,SiFirebase,SiGooglecloud
} from 'react-icons/si'
import {
  FaMicrochip, FaDesktop, FaCogs,
  FaProjectDiagram, FaIndustry, FaChartLine,FaWindows,FaAws
} from 'react-icons/fa'

const item = (Icon, label) => ({
  node: (
    <span className="flex items-center gap-3 text-xl font-semibold">
      <Icon className="text-4xl text-[#ff758f]"/>
      {label}
    </span>
  ),
  title: label,
})

// image file item: logo from /public/logos + label
const imgItem = (src, label) => ({
  node: (
    <span className="flex items-center gap-3 text-xl font-semibold">
      <img src={src} alt="" className="h-9 w-auto object-contain" />
      {label}
    </span>
  ),
  title: label,
})

const badge = (label) => ({
  node: (
    <span className="rounded-lg border border-[#ff758f] px-4 py-1.5 text-lg font-medium">
      {label}
    </span>
  ),
  title: label,
})

const groups = [
  {
    heading: 'Skills',
    rows: [
      {
        title: 'Electrical & Automation',
        direction: 'left',
        logos: [badge('PLC Programming'), badge('Motion Controls'), badge('HMI Design'), badge('Commissioning'), badge('TroubleShooting')],
      },
      {
        title: 'Development',
        direction: 'right',
       logos: [badge('IIOT Architecture'), badge('Web Development'), badge('Mobile App Development'),badge('Database Management'), badge('Field Device Visualization'), badge('Critical Mobile Alert System Development'), badge('Networking'), badge('Cloud Computing'), badge('DevOps Basics')],
   } ],
  },
  {
    heading: 'Tools',
    rows: [
      {
        title: 'Automation Tools',
        direction: 'left',
        logos: [
           imgItem('/logos/siemens.png', 'TIA Portal'),
           imgItem('/logos/siemens.png','SIMATIC Manager'),
           imgItem('/logos/siemens.png','SINAMICS Starter'),
           imgItem('/logos/ra.png', 'Studio 5000'),
           imgItem('/logos/ra.png', 'RSLogix 5000'),
           imgItem('/logos/ra.png', 'Drive Executive'),
           imgItem('/logos/mit.png', 'GX Works'),
           item(SiArduino, 'Arduino'),
           item(SiRaspberrypi, 'Raspberry Pi'),
        
        ],
      },
      {
        title: 'Development Tools',
        direction: 'right',
        logos: [
         item(SiJavascript, 'JavaScript'),
    item(SiPython, 'Python'),
    item(SiReact, 'React'),
    item(SiNextdotjs, 'Next.js'),
    item(SiNodedotjs, 'Node.js'),
     item(SiNodered, 'NodeRed'),
    item(SiTailwindcss, 'Tailwind CSS'),
     item(SiMysql, 'MySQL / MSSQL'),
    item(SiSupabase, 'Supabase'),
     item(SiFirebase, 'Firebase'),
    item(SiFlutter, 'Flutter'),
     item(FaWindows, 'Windows'),
      item(SiLinux, 'Linux'),
      item(FaAws, 'AWS'),
      item(SiGooglecloud, 'Google Cloud'),
        ],
      },
    ],
  },
]

const page = () => {
  return (
<div className="w-full min-h-dvh flex flex-col items-center justify-center">
  <div
    className="
      w-full min-w-0 text-center
          px-4 pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))]
      md:px-20 md:pt-40 md:pb-16
    "
  >
    <h1 className="text-4xl mb-12">Skills & Tools</h1>
    <div className="flex flex-col gap-16">
          {groups.map((group) => (
            <div key={group.heading}>
              <h2 className="text-3xl mb-8">{group.heading}</h2>
              <div className="flex flex-col gap-10">
                {group.rows.map((row) => (
                  <section key={row.title}>
                    <h3 className="text-lg font-medium mb-4 text-[#ff758f] ">{row.title}</h3>
                    <div className="relative w-full min-w-0 h-[80px] overflow-hidden">
                      <LogoLoop
                        logos={row.logos}
                        speed={80}
                        direction={row.direction}
                        logoHeight={40}
                        gap={48}
                        pauseOnHover
                        fadeOut
                        ariaLabel={row.title}
                      />
                    </div>
                  </section>
                ))}
              </div>
            </div>
          ))}
        </div>
  </div>
</div>
  )
}
export default page