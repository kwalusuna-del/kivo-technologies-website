"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cable, Cloud, Cpu, RadioTower, Router, ShieldCheck, Workflow } from "lucide-react";

const nodes = [
  { x: 90, y: 112, label: "FIBRE", Icon: Cable },
  { x: 270, y: 72, label: "CORE", Icon: Router },
  { x: 440, y: 130, label: "CLOUD", Icon: Cloud },
  { x: 120, y: 300, label: "WIRELESS", Icon: RadioTower },
  { x: 320, y: 270, label: "SYSTEMS", Icon: Cpu },
  { x: 475, y: 330, label: "SECURITY", Icon: ShieldCheck },
];

const links = [[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5]] as const;

export function NetworkMotion() {
  const reduce = useReducedMotion();
  return (
    <div className="network-motion" aria-label="Animated illustration of connected fibre, network and digital systems">
      <div className="network-motion-top"><span><i/> KIVO CONNECTIVITY GRID</span><span>LIVE SYSTEM MAP / 01</span></div>
      <svg className="network-svg" viewBox="0 0 560 410" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="networkLine" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#e33b47"/><stop offset="100%" stopColor="#ff9b9f"/></linearGradient>
          <radialGradient id="nodeGlow"><stop stopColor="#ff5964" stopOpacity=".55"/><stop offset="1" stopColor="#b5121b" stopOpacity="0"/></radialGradient>
        </defs>
        {links.map(([a,b],i)=>{const p=nodes[a],q=nodes[b];return <g key={i}>
          <path d={`M ${p.x} ${p.y} L ${q.x} ${q.y}`} className="network-link"/>
          <motion.path d={`M ${p.x} ${p.y} L ${q.x} ${q.y}`} className="network-beam" initial={{pathLength:0,opacity:0}} animate={reduce?{pathLength:1,opacity:.7}:{pathLength:[0,1],opacity:[0,.9,0]}} transition={{duration:2.4,delay:i*.35,repeat:Infinity,repeatDelay:.65,ease:"easeInOut"}}/>
        </g>})}
        {nodes.map(({x,y,label,Icon},i)=><motion.g key={label} initial={false} animate={reduce?{y:0}:{y:[0,-7,0]}} transition={{duration:3.6+i*.35,repeat:Infinity,ease:"easeInOut",delay:i*.22}}>
          <circle cx={x} cy={y} r="39" fill="url(#nodeGlow)"/>
          <circle cx={x} cy={y} r="25" className="network-node-ring"/>
          <foreignObject x={x-12} y={y-12} width="24" height="24"><div className="network-node-icon"><Icon size={21}/></div></foreignObject>
          <text x={x} y={y+48} textAnchor="middle" className="network-node-label">{label}</text>
        </motion.g>)}
        {!reduce && <motion.circle r="4" fill="#fff" filter="drop-shadow(0 0 7px #ff5360)" animate={{cx:[90,270,440,475,320,120,90],cy:[112,72,130,330,270,300,112]}} transition={{duration:10,repeat:Infinity,ease:"linear"}}/>}
      </svg>
      <motion.div className="network-status-card" animate={reduce?{}:{y:[0,-5,0]}} transition={{duration:4,repeat:Infinity,ease:"easeInOut"}}>
        <span className="status-pulse"/><span><b>CONNECTED BY DESIGN</b><small>Fibre · IP networks · Digital systems</small></span><Workflow size={18}/>
      </motion.div>
      <div className="network-coordinate">BUILDING TOMORROW, TODAY. <span>●</span> KIVO / KE</div>
    </div>
  );
}
