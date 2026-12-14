import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const cursors = [
  { name: 'NAV', color: '#2457ff' },
  { name: 'TYPE', color: '#ff4d00' },
  { name: 'WORK', color: '#1b1b18' },
];

export default function LiveAssembly({ onComplete }) {
  const root = useRef(null);
  const [visible, setVisible] = useState(true);

  const finish = () => {
    gsap.killTweensOf(root.current?.querySelectorAll('*') || []);
    setVisible(false);
    sessionStorage.setItem('portfolio-assembly-seen', '1');
    onComplete();
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      const timer = window.setTimeout(finish, 250);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish, defaults: { ease: 'power3.inOut' } });
      tl.fromTo('.assembly-status', { opacity: 0 }, { opacity: 1, duration: .4 })
        .to('.assembly-status', { opacity: 0, duration: .25 }, 2.3)
        .fromTo('.assembly-cursor', { x: '-14vw', y: '20vh', opacity: 0 }, { opacity: 1, duration: .55 }, '<')
        .fromTo('.assembly-nav-target', { scaleX: 0 }, { scaleX: 1, duration: .65 }, 1.0)
        .to('.assembly-cursor--nav', { x: 0, y: 0, duration: .85 }, 1.05)
        .to('.assembly-nav-cue', { scale: [1, .82, 1], duration: .35 }, 1.72)
        .fromTo('.assembly-hero-line', { yPercent: 115 }, { yPercent: 0, stagger: .18, duration: .8 }, 1.6)
        .fromTo('.assembly-cursor--type', { x: '110vw', y: '70vh', opacity: 0 }, { opacity: 1, duration: .7 }, 1.55)
        .to('.assembly-cursor--type', { x: '32vw', y: '15vh', duration: .9 }, 2.15)
        .fromTo('.assembly-copy-target', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55 }, 2.8)
        .fromTo('.assembly-cursor--work', { x: '-10vw', y: '110vh', opacity: 0 }, { opacity: 1, duration: .65 }, 3.05)
        .to('.assembly-cursor--work', { x: '48vw', y: '67vh', duration: 1.05 }, 3.4)
        .to('.assembly-project-target', { backgroundColor: '#2457ff', color: '#fffdf7', duration: .45 }, 4.35)
        .to('.assembly-work-cue', { scale: [1, .78, 1], duration: .32 }, 4.55)
        .to({ y: 0 }, { y: window.innerHeight * .72, duration: 1.15, onUpdate() { window.scrollTo(0, this.targets()[0].y); } }, 4.65)
        .to('.assembly-cursor', { opacity: 0, duration: .4 }, 6.0)
        .to(root.current, { opacity: 0, duration: .55 }, 6.25);
    }, root);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div ref={root} className="assembly" role="dialog" aria-label="Building portfolio interface">
      <p className="assembly-status">ASSEMBLING / 03 CONTRIBUTORS</p>
      <div className="assembly-frame">
        <div className="assembly-nav-target"><span>MUTHUGOPI J</span><b>INDEX / WORK / CONTACT</b></div>
        <div className="assembly-heading">
          <span className="assembly-hero-line">MUTHUGOPI</span>
          <span className="assembly-hero-line assembly-hero-line--accent">ENGINEERS.</span>
        </div>
        <p className="assembly-copy-target">Full-stack developer · Backend engineering · ECE student</p>
        <div className="assembly-project-target">SELECTED WORK / 01—05</div>
      </div>
      <button className="assembly-skip" type="button" onClick={finish}>Skip introduction <span>↗</span></button>
      {cursors.map((cursor) => (
        <div key={cursor.name} className={`assembly-cursor assembly-cursor--${cursor.name.toLowerCase()}`} aria-hidden="true">
          <svg width="22" height="30" viewBox="0 0 22 30"><path d="M1 1v21l6-6 4 11 4-2-4-10h8L1 1z" fill="#fffdf7" stroke="#171714" strokeWidth="1.5" /></svg>
          <span style={{ backgroundColor: cursor.color }}>{cursor.name}</span>
        </div>
      ))}
      <span className="assembly-nav-cue" />
      <span className="assembly-work-cue" />
    </div>
  );
}
