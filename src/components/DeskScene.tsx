import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
export default function DeskScene() {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0); const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-1,1], [3,-3]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(px, [-1,1], [-4,4]), { stiffness: 80, damping: 20 });
  function move(e: MouseEvent<HTMLDivElement>) { const r=ref.current?.getBoundingClientRect(); if(!r)return; px.set((e.clientX-r.left)/r.width-.5); py.set((e.clientY-r.top)/r.height-.5); }
  return <div className="scene-wrap" ref={ref} onMouseMove={move} onMouseLeave={()=>{px.set(0);py.set(0)}}>
    <motion.div className="desk-scene" style={{rotateX:rx,rotateY:ry}}>
      <div className="scene-wall"/><div className="wall-shelf"><i/><i/><i/></div>
      <div className="lamp"><span className="lamp-shade"/><span className="lamp-arm"/><span className="lamp-base"/></div>
      <div className="lamp-glow"/>
      <div className="monitor"><div className="monitor-screen"><div className="screen-nav"><b>BV.</b><span>PORTFOLIO / 2026</span><span>MENU +</span></div><div className="screen-copy"><small>AVAILABLE FOR OPPORTUNITIES</small><strong>Ideas into<br/><em>interfaces.</em></strong><p>Developer · Builder · Problem solver</p><div className="screen-cta">EXPLORE MY WORK ↗</div></div><div className="screen-orbit o1"/><div className="screen-orbit o2"/><div className="screen-glass"/></div><div className="monitor-neck"/><div className="monitor-foot"/></div>
      <div className="keyboard"><span/><span/><span/><span/><span/><span/></div><div className="coffee"><i/></div><div className="plant"><i/><i/><i/><b/></div><div className="desk-surface"/><div className="desk-front"/>
    </motion.div>
    <div className="scene-caption"><span>01 / DIGITAL WORKSPACE</span><span>MOVE YOUR CURSOR</span></div>
  </div>;
}
