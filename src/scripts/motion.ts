// Animacje przewijania dla całej strony.
// Zasada: HTML bez JS jest kompletny i widoczny. Ten skrypt dopiero dokłada ruch,
// a przy prefers-reduced-motion nie robi nic.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  document.documentElement.classList.add('js-motion');

  // Płynne przewijanie zsynchronizowane z ScrollTrigger.
  const lenis = new Lenis({ lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  heroIntro();
  tileReveals();
  parallax();
  textReveals();
  staggerLists();
  productShelf();
  peekaboo();
  robotTrack();
  adaGuide();

  // Zdjęcia ładują się leniwie i zmieniają wysokość strony: przeliczamy pozycje.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/** Wejście nagłówka: litery tytułu wskakują po kolei jak klocki, kropki z logo spadają na miejsce. */
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } });
  const letters = gsap.utils.toArray<HTMLElement>('[data-hero-title] .ch');
  if (letters.length) {
    tl.from(letters, { yPercent: 110, rotate: () => gsap.utils.random(-14, 14), opacity: 0, duration: 0.7, stagger: 0.05 });
  } else {
    tl.from('[data-hero-title]', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' });
  }
  tl.from('[data-hero-dot]', { y: -160, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'bounce.out' }, 0.2);
  tl.from('[data-hero-lead], [data-hero-extra]', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.6');
}

/** Zdjęcia odsłaniają się kafelek po kafelku, w losowej kolejności, kiedy wjadą na ekran. */
function tileReveals() {
  gsap.utils.toArray<HTMLElement>('[data-tiles]').forEach((fig) => {
    const cells = fig.querySelectorAll('.tiles-mask span');
    if (!cells.length) return;
    gsap.to(cells, {
      scale: 0,
      duration: 0.5,
      ease: 'power2.in',
      stagger: { each: 0.035, from: 'random' },
      scrollTrigger: { trigger: fig, start: 'top 92%', once: true },
    });
  });
}

/** Zdjęcie przesuwa się w ramce wolniej niż strona. */
function parallax() {
  gsap.utils.toArray<HTMLElement>('.tile-image[style] [data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -6 },
      { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

/** Bloki tekstu: delikatne wejście z dołu. */
function textReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el.children, {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}

/** Listy kart i plików wskakują po kolei. */
function staggerLists() {
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((list) => {
    gsap.from(list.children, {
      y: 36,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.4)',
      stagger: 0.07,
      scrollTrigger: { trigger: list, start: 'top 88%', once: true },
    });
  });
}

/** Półka z produktami na stronie głównej: na dużym ekranie przypięta i przewijana w poziomie. */
function productShelf() {
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  const track = shelf?.querySelector<HTMLElement>('[data-shelf-track]');
  if (!shelf || !track) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px)', () => {
    const distance = () => track.scrollWidth - shelf.clientWidth;
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: shelf,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
  });
}

/** Ada Pixel wychyla się zza krawędzi przy przewijaniu. */
function peekaboo() {
  gsap.utils.toArray<HTMLElement>('[data-peek]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 60, rotate: -12 },
      { yPercent: 0, rotate: 4, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'center center', scrub: 0.5 } },
    );
  });
}

/**
 * Robot na kratownicy (strona główna).
 * Trasa łączy punkty [data-waypoint] liniami pod kątem prostym, zaokrąglonymi do siatki tła.
 * Przy przewijaniu robot jedzie po trasie i rysuje za sobą linię, a strzałki obok pokazują aktualną komendę.
 */
function robotTrack() {
  const root = document.querySelector<HTMLElement>('[data-robot-track]');
  if (!root) return;
  const svg = root.querySelector<SVGSVGElement>('svg')!;
  const done = svg.querySelector<SVGPathElement>('.track-done')!;
  const ghost = svg.querySelector<SVGPathElement>('.track-ghost')!;
  const robot = svg.querySelector<SVGGElement>('.robot')!;
  const host = root.parentElement!;
  const cell = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cell')) || 48;

  const arrows = root.querySelectorAll<HTMLElement>('[data-cmd]');
  let length = 0;

  // Wylicza trasę z aktualnych pozycji sekcji. Wołane przy starcie i przy każdym odświeżeniu (resize, załadowane zdjęcia).
  const updatePath = () => {
    const hostBox = host.getBoundingClientRect();
    const width = host.clientWidth;
    const height = host.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.style.height = `${height}px`;

    // Kratka tła jest wyśrodkowana na body: liczymy przesunięcie, żeby trasa szła po liniach kratki.
    const offsetX = (document.body.clientWidth / 2 - hostBox.left) % cell;
    const snap = (v: number, off = 0) => Math.round((v - off) / cell) * cell + off;

    const points = gsap.utils.toArray<HTMLElement>('[data-waypoint]').map((el) => {
      const b = el.getBoundingClientRect();
      const side = el.dataset.waypoint;
      const x = side === 'right' ? width - cell : side === 'center' ? width / 2 : cell;
      return { x: snap(x, offsetX), y: snap(b.top - hostBox.top + b.height / 2) };
    });
    if (points.length < 2) return;

    // Ruch jak na macie: w dół wzdłuż marginesu, a w przerwie między sekcjami (tam stoją znaczniki) w bok.
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` V${points[i].y} H${points[i].x}`;
    }
    done.setAttribute('d', d);
    ghost.setAttribute('d', d);
    length = done.getTotalLength();
    gsap.set(done, { strokeDasharray: length, strokeDashoffset: length });
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1360px)', () => {
    updatePath();
    ScrollTrigger.addEventListener('refreshInit', updatePath);
    let lastDir = '';

    gsap.to(robot, {
      motionPath: { path: done, align: done, alignOrigin: [0.5, 0.5], autoRotate: true },
      ease: 'none',
      scrollTrigger: {
        trigger: host,
        start: 'top top+=120',
        end: 'bottom bottom',
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate(self) {
          gsap.set(done, { strokeDashoffset: length * (1 - self.progress) });
          // Kierunek jazdy robota podświetla odpowiednią strzałkę w „programie”.
          const rot = gsap.getProperty(robot, 'rotation') as number;
          const r = (((Math.round(rot / 90) * 90) % 360) + 360) % 360;
          const dir = r === 90 ? 'down' : r === 0 ? 'right' : r === 180 ? 'left' : 'up';
          if (dir !== lastDir) {
            lastDir = dir;
            arrows.forEach((a) => a.classList.toggle('is-active', a.dataset.cmd === dir));
          }
        },
      },
    });
    ScrollTrigger.create({ trigger: host, start: 'top center', end: 'bottom center', toggleClass: { targets: root, className: 'is-active' } });
    root.classList.add('is-ready');

    return () => {
      ScrollTrigger.removeEventListener('refreshInit', updatePath);
      root.classList.remove('is-ready');
    };
  });
}

/**
 * Ada Pixel (strona /ada-pixel): wychyla się zza krawędzi ekranu przy znacznikach <AdaSpot>,
 * macha i mówi dymkiem. Mruga i kiwa kitką cały czas; po kliknięciu podskakuje.
 */
function adaGuide() {
  const guide = document.querySelector<HTMLElement>('[data-ada-guide]');
  if (!guide) return;
  const body = guide.querySelector<HTMLElement>('[data-ada-body]')!;
  const bubble = guide.querySelector<HTMLElement>('[data-ada-bubble]')!;
  // Macha rączka zwrócona do treści (po lewej stronie rysunku; przy lewej krawędzi rysunek jest odbity).
  const arm = guide.querySelector('.ada-arm-l')!;
  const tuft = guide.querySelector('.ada-tuft')!;
  const eyes = guide.querySelector('.ada-eyes')!;
  const spots = gsap.utils.toArray<HTMLElement>('[data-ada-spot]');

  // Schowana za krawędzią. dir = 1 dla prawej krawędzi, -1 dla lewej.
  let dir = 1;
  gsap.set(body, { xPercent: 110, rotation: 0 });

  // GSAP ignoruje CSS transform-origin w SVG, więc punkty obrotu podajemy w układzie viewBox (AdaSvg.astro).
  const blink = () => {
    gsap.to(eyes, { scaleY: 0.1, svgOrigin: '100 118', duration: 0.08, yoyo: true, repeat: 1 });
    gsap.delayedCall(gsap.utils.random(2, 5), blink);
  };
  gsap.delayedCall(2, blink);
  gsap.to(tuft, { rotation: 8, svgOrigin: '94 54', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // Spokojne machanie: mały kąt wokół ramienia. Zawsze najwyżej jedno machanie naraz,
  // inaczej dwie animacje walczą o rotację rączki i ta „lata”.
  let waveTl: gsap.core.Timeline | undefined;
  const wave = () => {
    waveTl?.kill();
    waveTl = gsap
      .timeline({ defaults: { svgOrigin: '64 172', overwrite: 'auto' } })
      .to(arm, { rotation: 14, duration: 0.3, ease: 'sine.out' })
      .to(arm, { rotation: -6, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 })
      .to(arm, { rotation: 0, duration: 0.3, ease: 'sine.inOut' });
    return waveTl;
  };

  const narrow = window.matchMedia('(max-width: 700px)');
  let current = -2;
  let tl: gsap.core.Timeline | undefined;

  const show = (i: number) => {
    if (i === current) return;
    current = i;
    const spot = spots[i];
    const side = spot?.dataset.adaSpot;

    tl?.kill();
    waveTl?.kill();
    tl = gsap.timeline();
    tl.to(arm, { rotation: 0, svgOrigin: '64 172', duration: 0.15, overwrite: 'auto' }, 0);
    tl.to(bubble, { opacity: 0, scale: 0.6, duration: 0.15 }, 0);
    tl.to(body, { xPercent: () => 110 * dir, rotation: 0, duration: 0.35, ease: 'power2.in' });
    if (!spot || side === 'hide') return;

    const say = spot.dataset.say ?? '';
    tl.add(() => {
      dir = side === 'left' ? -1 : 1;
      guide.dataset.side = side;
      bubble.textContent = say;
      gsap.set(body, { xPercent: 110 * dir });
    });
    tl.to(body, { xPercent: () => 36 * dir, rotation: () => -14 * dir, duration: 0.7, ease: 'back.out(1.6)' });
    // Machanie zagnieżdżone w tl: tl.kill() zatrzymuje też machanie.
    const w = wave();
    tl.addLabel('wave', '-=0.1');
    tl.add(w, 'wave');
    if (say) tl.to(bubble, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 'wave');
    // Na wąskim ekranie Ada zachodziłaby na tekst, więc po skończonym machaniu wraca za krawędź.
    if (narrow.matches) tl.to(body, { xPercent: () => 110 * dir, rotation: 0, duration: 0.45, ease: 'power2.in' }, `wave+=${w.duration() + 0.6}`);
  };

  spots.forEach((spot, i) => {
    ScrollTrigger.create({
      trigger: spot,
      start: 'top 70%',
      onEnter: () => show(i),
      onLeaveBack: () => show(i - 1),
    });
  });

  // Przy stopce Ada się chowa, żeby nie zasłaniała kontaktu.
  ScrollTrigger.create({
    trigger: '.site-footer',
    start: 'top 85%',
    onEnter: () => show(-1),
    onLeaveBack: () => show(spots.length - 1),
  });

  // Podskok zawsze z y = 0 i bez nakładania się: szybkie podwójne kliknięcie nie zostawi Ady w powietrzu.
  let jump: gsap.core.Tween | undefined;
  body.addEventListener('click', () => {
    if (jump?.isActive()) return;
    jump = gsap.fromTo(body, { y: 0 }, { y: -26, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1 });
    wave();
  });
}
