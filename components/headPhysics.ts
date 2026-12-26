import { Bodies, Body, Composite, Constraint, Engine, Sleeping, Vector } from "matter-js";
import s from "./Paper.module.css";

type Sticker = { body: Body; el: HTMLElement; expires: number };

// Convex outline of the hair, cheeks and chin, in sticker pixels.
const outline = [[0,213],[42,56],[106,5],[272,8],[410,79],[489,226],
  [432,351],[340,445],[269,469],[177,466],[101,432],[32,360]];

export function createPile() {
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1.65;
  const stickers: Sticker[] = [];
  let walls: Body[] = [];
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let cleanup = 0;
  let held: Sticker | null = null;
  let cancelGrip: (() => void) | undefined;

  function enableThrow(item: Sticker) {
    const { el, body } = item;
    let grip: Constraint | null = null;
    let pointer = -1;
    const samples: { x: number; y: number; time: number }[] = [];

    function track(event: PointerEvent) {
      if (!grip || event.pointerId !== pointer) return;
      const point = { x: event.clientX, y: event.clientY, time: event.timeStamp };
      grip.pointA.x = point.x;
      grip.pointA.y = point.y;
      samples.push(point);
      while (samples[0].time < point.time - 100) samples.shift();
      Sleeping.set(body, false);
      wake();
    }

    function release(event?: PointerEvent) {
      if (!grip || (event && event.pointerId !== pointer)) return;
      const throwing = event?.type === "pointerup";
      if (throwing) track(event);
      Composite.remove(engine.world, grip);
      grip = null;
      held = null;
      cancelGrip = undefined;
      window.removeEventListener("blur", releaseOnBlur);
      if (el.hasPointerCapture(pointer)) el.releasePointerCapture(pointer);
      el.removeAttribute("data-held");
      const first = samples[0];
      const last = samples[samples.length - 1];
      // Matter velocities are pixels per 60 Hz frame. A pause before release drops the head.
      const v = Vector.mult(Vector.sub(last, first), (1000 / 60) / Math.max(16, last.time - first.time));
      const velocity = throwing ? Vector.mult(v, Math.min(1, 32 / (Vector.magnitude(v) || 1))) : { x: 0, y: 0 };
      Body.setVelocity(body, velocity);
      const torque = Vector.cross(Vector.sub(last, body.position), velocity);
      Body.setAngularVelocity(body, Math.max(-.2, Math.min(.2, torque / (el.offsetWidth ** 2))));
      Sleeping.set(body, false);
      item.expires = performance.now() + 14000;
      stickers.splice(stickers.indexOf(item), 1);
      stickers.push(item);
      scheduleCleanup();
      wake();
    }
    function releaseOnBlur() { release(); }

    el.onpointerdown = event => {
      if (held || event.button !== 0 || !event.isPrimary) return;
      event.preventDefault();
      pointer = event.pointerId;
      el.setPointerCapture(pointer);
      held = item;
      cancelGrip = releaseOnBlur;
      el.dataset.held = "true";
      scheduleCleanup();
      const point = { x: event.clientX, y: event.clientY };
      grip = Constraint.create({
        pointA: point, bodyB: body, pointB: Vector.sub(point, body.position),
        length: 0, stiffness: .28, damping: .18,
      });
      Composite.add(engine.world, grip);
      samples.length = 0;
      track(event);
      window.addEventListener("blur", releaseOnBlur);
    };
    el.onpointermove = track;
    el.onpointerup = el.onpointercancel = el.onlostpointercapture = release;
  }

  function resize() {
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    Composite.remove(engine.world, walls);
    walls = [[w/2,h+60,w+240,120],[w/2,-60,w+240,120],[-60,h/2,120,h*3],[w+60,h/2,120,h*3]]
      .map(([x,y,width,height]) => Bodies.rectangle(x,y,width,height,{ isStatic: true }));
    Composite.add(engine.world, walls);
    for (const { body, el } of stickers) {
      const r = el.offsetWidth / 2;
      Body.setPosition(body, {
        x: Math.max(r, Math.min(w-r, body.position.x)),
        y: Math.min(h-r, body.position.y),
      });
      Sleeping.set(body, false);
    }
    wake();
  }

  function fadeOldest() {
    const item = stickers.find(sticker => sticker !== held);
    if (!item) return;
    stickers.splice(stickers.indexOf(item), 1);
    item.el.style.pointerEvents = "none";
    Composite.remove(engine.world, item.body);
    item.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1250, fill: "forwards" })
      .onfinish = () => item.el.remove();
    for (const { body } of stickers) Sleeping.set(body, false);
    wake();
  }

  function scheduleCleanup() {
    clearTimeout(cleanup);
    const next = stickers.find(sticker => sticker !== held);
    if (!next) return;
    cleanup = window.setTimeout(() => {
      fadeOldest();
      scheduleCleanup();
    }, Math.max(0, next.expires - performance.now()));
  }

  function wake() {
    if (frame || !stickers.length) return;
    previous = performance.now();
    frame = requestAnimationFrame(step);
  }

  function step(now: number) {
    elapsed += Math.min(64, now - previous);
    previous = now;
    const tick = 1000 / 120;
    while (elapsed >= tick) {
      Engine.update(engine, tick);
      elapsed -= tick;
    }
    for (const { body, el } of stickers) {
      el.style.transform = `translate3d(${body.position.x}px,${body.position.y}px,0) translate(-50%,-50%) rotate(${body.angle}rad)`;
    }
    frame = stickers.some(item => !item.body.isSleeping) ? requestAnimationFrame(step) : 0;
  }

  const layer = document.createElement("div");
  layer.className = s.pile;
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  resize();
  window.addEventListener("resize", resize);

  return {
    drop(source: HTMLElement, rect: DOMRect, direction: number) {
      const width = source.offsetWidth;
      const scale = width / 496;
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const body = Bodies.fromVertices(x, y, [outline.map(([x,y]) => ({x:x*scale, y:y*scale}))],
        { restitution: .56, friction: .48, frictionAir: .006 });
      Body.setAngle(body, 4 * Math.PI / 180);
      Body.setVelocity(body, { x: direction * (1.8 + Math.random()*3.5), y: -2 });
      Body.setAngularVelocity(body, direction * (.025 + Math.random()*.045));
      const el = source.cloneNode(true) as HTMLElement;
      el.removeAttribute("data-new");
      el.style.width = width + "px";
      el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(4deg)`;
      layer.append(el);
      Composite.add(engine.world, body);
      const item = { body, el, expires: performance.now() + 14000 };
      stickers.push(item);
      enableThrow(item);
      const limit = Math.max(4, Math.min(9, Math.floor(innerWidth / width)));
      while (stickers.length > limit) fadeOldest();
      scheduleCleanup();
      wake();
    },
    destroy() {
      cancelGrip?.();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      clearTimeout(cleanup);
      layer.remove();
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    },
  };
}
