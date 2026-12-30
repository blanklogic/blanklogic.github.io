import { useLayoutEffect, useRef } from 'react';

export default function River({ animated }: { animated: boolean }) {
  const position = useRef(0.5);
  const scene = useRef<SVGSVGElement>(null);
  const route = useRef<SVGPathElement>(null);
  const boat = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const svg = scene.current;
    const path = route.current;
    const vessel = boat.current;

    const page = svg.parentElement;
    const canTravel = typeof path.getPointAtLength === 'function' && typeof path.getTotalLength === 'function';

    let frame = 0;
    let length = 0;
    let narrow = false;
    let previous: number | undefined;
    let readingPosition = 0;

    function finishWave() {
      vessel.classList.remove('waving');
    }

    function draw() {
      frame = 0;
      const owner = narrow ? page : document.documentElement;
      const range = owner.scrollHeight - owner.clientHeight;
      readingPosition = range > 0 ? Math.min(1, Math.max(0, owner.scrollTop / range)) : 0;
      if (!canTravel) return;
      if (animated) position.current = readingPosition;
      const progress = position.current;
      const inset = Math.min(length / 2, narrow ? 38 : 62);
      const point = path.getPointAtLength(inset + progress * (length - 2 * inset));
      const delta = progress - (previous ?? progress);
      const moving = delta !== 0;
      const lean = Math.max(-5, Math.min(5, delta * 600));
      vessel.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${lean}) scale(${narrow ? .65 : .94})`);
      vessel.classList.toggle('moving', moving);
      if (moving) {
        vessel.classList.add('waving');
        schedule();
      }
      previous = progress;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function layout() {
      const { clientWidth: w, clientHeight: h } = svg;
      const wasNarrow = narrow;
      narrow = window.matchMedia('(max-width: 1020px)').matches;
      if (length && wasNarrow !== narrow) {
        const owner = narrow ? page : document.documentElement;
        owner.scrollTo({ top: readingPosition * (owner.scrollHeight - owner.clientHeight), behavior: 'instant' });
      }
      path.setAttribute('d', narrow
        ? `M-8 37 C${w*.25} 24 ${w*.33} 48 ${w*.55} 35 S${w*.8} 36 ${w+8} 34`
        : `M${w*.54} -16 C${w*1.1} ${h*.19} ${-w*.1} ${h*.25} ${w*.5} ${h*.5} S${w*.12} ${h*.82} ${w*.52} ${h+16}`);
      if (canTravel) {
        length = path.getTotalLength();
      } else {
        length = 1;
        vessel.setAttribute('transform', narrow
          ? `translate(${w / 2} 36) scale(.65)`
          : `translate(${w / 2} ${h / 2}) scale(.94)`);
      }
      schedule();
    }

    const flipper = vessel.querySelector('.flipper');
    flipper.addEventListener('animationend', finishWave);
    finishWave();
    vessel.classList.remove('moving');
    svg.classList.toggle('animated', canTravel && animated);
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(page.querySelector('main'));
    observer.observe(svg);
    window.addEventListener('pageshow', layout);
    window.addEventListener('hashchange', schedule);
    page.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', layout);
    return () => {
      flipper.removeEventListener('animationend', finishWave);
      observer.disconnect();
      window.removeEventListener('pageshow', layout);
      window.removeEventListener('hashchange', schedule);
      page.removeEventListener('scroll', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', layout);
      cancelAnimationFrame(frame);
    };
  }, [animated]);

  return <svg className="river" ref={scene} aria-hidden="true" focusable="false">
    <defs>
      <path id="channel" ref={route} />
      <pattern id="ripples" width="66" height="74" patternUnits="userSpaceOnUse">
        <path d="M4 9q5-3 10 0t10 0m16 30h16m-9 5h6M13 60h6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </pattern>
    </defs>
    <g fill="none" className="water">
      <use href="#channel" stroke="var(--bank)" strokeWidth="1.13em" />
      <use href="#channel" stroke="var(--paper)" strokeWidth="1.09em" />
      <use href="#channel" stroke="var(--water)" strokeWidth="1em" />
      <use href="#channel" stroke="url(#ripples)" strokeWidth="1em" />
    </g>
    <g ref={boat} transform="translate(55 60)">
      <g className="wake" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M-43 -1q12 9 32 9m-19 4h21M8 8q17 1 28-6"/>
      </g>
      <ellipse cx="0" cy="3" rx="32" ry="5" fill="#245454" opacity=".25" />
      <g stroke="#243b3a" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M-31-10v-16h26v18" fill="#ffefc3"/>
        <path d="M-34-24l6-8h21l6 8Z" fill="#dc5537"/>
        <path d="M-26-20h7v7h-7zm12 0h5v7h-5z" fill="#568c87"/>
        <g transform="translate(-4 -42) scale(1.5)" stroke="none" shapeRendering="crispEdges">
          <g className="passenger">
            <path fill="#14283c" d="M8 1h8v1h3v2h2v3h1v6h-1v2h1v5h-3v2h-3v1H8v-1H5v-2H2v-5h1v-2H2V7h1V4h2V2h3Z"/>
            <path fill="#33506a" d="M6 3h3V2h6v1h-5v1H7v2H5V4h1Z"/>
            <path fill="#fffaf0" d="M6 6h5v1h2V6h5v1h1v2h1v4h-2v2H6v-2H4V9h1V7h1ZM8 16h8v1h1v4H7v-4h1Z"/>
            <path fill="#ff9a89" d="M5 12h3v1H5zm11 0h3v1h-3Z"/>
            <g className="eyes">
              <path fill="#102033" d="M7 9h3v3H7zm7 0h3v3h-3Z"/>
              <path fill="white" d="M7 9h1v1H7zm7 0h1v1h-1Z"/>
            </g>
            <path fill="#ffad32" d="M10 12h4v1h-1v1h-2v-1h-1ZM6 22h5v2H5v-1h1zm7 0h5v1h1v1h-6Z"/>
            <path fill="#c73b3d" d="M5 15h14v2H9v3H6v-3H5Z"/>
            <path fill="#ff6959" d="M5 14h3v1h8v-1h3v2H8v3H6v-3H5Z"/>
            <g transform="translate(20 15) scale(1.3)">
              <g className="flipper">
                <path fill="#14283c" d="M-1-1h3v1h2v2h1v3H1V4h-2Z"/>
                <path fill="#385770" d="M0 0h2v1h1v2h1v1H2V3H1V2H0Z"/>
              </g>
            </g>
          </g>
        </g>
        <path d="M-38-12Q0-6 39-16L27 0Q8 5-28 1Z" fill="#b9482d"/>
        <path d="M-34-7Q0-1 35-11" fill="none" stroke="#ffda88" strokeWidth="3"/>
        <circle cx="-15" cy="-6" r="4" fill="#192d31"/>
        <circle cx="-15" cy="-6" r="1.6" fill="#fff" stroke="none"/>
      </g>
    </g>
  </svg>;
}
