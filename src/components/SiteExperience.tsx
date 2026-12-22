import { motion, useScroll, useSpring } from 'framer-motion';

export function SiteExperience() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: .25 });
  return <>
    <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#b84712] via-[#f36c21] to-[#ffb17d]" style={{ scaleX: progress }}/>
    <div aria-hidden="true" className="rx-grain"/>
  </>;
}
