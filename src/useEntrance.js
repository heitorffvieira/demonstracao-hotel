import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const entrancePortraitQuery = "(max-aspect-ratio: 4/5)";
const entranceId = "villa-entrance";
const outside = 6;
const optics = {
  landscape: { width: 1672, height: 941, portal: [537, 343, 1123, 717], lobby: [1672, 941] },
  portrait: { width: 941, height: 1672, portal: [238, 752, 699, 1049], lobby: [1260, 709] },
};

const mix = gsap.utils.interpolate;
const clamp = gsap.utils.clamp;
const settleAim = gsap.parseEase("power2.in");

export function finishEntrance(focusHeading = false) {
  const trigger = ScrollTrigger.getById(entranceId);
  if (!trigger) return false;
  window.scrollTo({ top: Math.ceil(trigger.end), behavior: "instant" });
  ScrollTrigger.update();
  trigger.getTween()?.progress(1);
  if (focusHeading) {
    requestAnimationFrame(() => document.getElementById("hero-title")?.focus({ preventScroll: true }));
  }
  return true;
}

function apertureMask({ width, height, portal: [left, top, right, bottom] }) {
  const x1 = `${left / width * 100}%`;
  const x2 = `${right / width * 100}%`;
  const y1 = `${top / height * 100}%`;
  const y2 = `${bottom / height * 100}%`;
  return `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x1} ${y1}, ${x2} ${y1}, ${x2} ${y2}, ${x1} ${y2}, ${x1} ${y1}, 0 0)`;
}

export function useEntrance(hero, enabled, onReveal) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const stage = hero.current;
    const lobby = stage.querySelector(".entrance-lobby");
    const wall = stage.querySelector(".entrance-wall");
    const matte = stage.querySelector(".entrance-matte");
    const portrait = window.matchMedia(entrancePortraitQuery);
    const camera = { position: 0 };
    let width, height, layout, facadeFit, lobbyFit, previousReveal;

    function draw() {
      const progress = camera.position;
      const distance = mix(-2.4, outside, progress);
      const exteriorScale = facadeFit * outside / Math.max(distance, .65);
      const [left, top, right, bottom] = layout.portal;
      const aim = settleAim(progress);
      const eyeX = mix((left + right) / 2, layout.width / 2, aim);
      const eyeY = mix((top + bottom) / 2, layout.height / 2, aim);
      const x = width / 2 - eyeX * exteriorScale;
      const y = height / 2 - eyeY * exteriorScale;
      wall.style.visibility = distance > .65 ? "visible" : "hidden";
      wall.style.transform = `translate3d(${x}px,${y}px,0) scale(${exteriorScale})`;

      const exitLeft = clamp(0, width, x + left * exteriorScale);
      const exitRight = clamp(0, width, x + right * exteriorScale);
      const exitTop = clamp(0, height, y + top * exteriorScale);
      const exitBottom = clamp(0, height, y + bottom * exteriorScale);
      const [lobbyWidth, lobbyHeight] = layout.lobby;
      const visibleScale = Math.max((exitRight - exitLeft) / lobbyWidth, (exitBottom - exitTop) / lobbyHeight);
      // O salão está atrás da entrada. A distância maior faz a imagem recuar mais devagar.
      const lobbyScale = Math.max(visibleScale * 1.035, lobbyFit * 3.64 / (distance + 5.65));
      const lobbyX = (exitLeft + exitRight - lobbyWidth * lobbyScale) / 2;
      const lobbyY = (exitTop + exitBottom - lobbyHeight * lobbyScale) / 2;
      lobby.style.transform = `translate3d(${lobbyX}px,${lobbyY}px,0) scale(${lobbyScale})`;

    }

    function measure() {
      width = stage.clientWidth;
      height = stage.clientHeight;
      layout = portrait.matches ? optics.portrait : optics.landscape;
      facadeFit = Math.max(width / layout.width, height / layout.height);
      lobbyFit = Math.max(width / layout.lobby[0], height / layout.lobby[1]);
      wall.style.width = `${layout.width}px`;
      wall.style.height = `${layout.height}px`;
      lobby.style.width = `${layout.lobby[0]}px`;
      lobby.style.height = `${layout.lobby[1]}px`;
      matte.style.clipPath = apertureMask(layout);
      draw();
    }

    measure();
    const motion = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: entranceId, trigger: stage, start: "top top", pin: true,
          end: () => `+=${Math.round(stage.clientHeight * (portrait.matches ? 1.38 : 1.66))}`,
          scrub: .48, anticipatePin: 1, onRefresh: measure,
        },
        onUpdate() {
          const ready = this.progress() >= .86;
          if (ready !== previousReveal) {
            previousReveal = ready;
            onReveal(ready);
          }
        },
      });
      timeline
        .to(camera, { position: 1, duration: 1, ease: "sine.out", onUpdate: draw }, 0)
        .fromTo(".hero-shade", { opacity: .42 }, { opacity: 1, duration: .35 }, .62)
        .to(".entrance-guide", { autoAlpha: 0, y: -8, duration: .16 }, .64)
        .fromTo(".hero-content", { autoAlpha: 0, y: 27 }, { autoAlpha: 1, y: 0, duration: .25, ease: "power2.out" }, .74)
        .fromTo(".hero-scroll", { autoAlpha: 0 }, { autoAlpha: 1, duration: .11 }, .89);
    }, stage);

    const remeasure = () => ScrollTrigger.refresh();
    portrait.addEventListener("change", remeasure);
    return () => {
      portrait.removeEventListener("change", remeasure);
      motion.revert();
    };
  }, [hero, enabled, onReveal]);
}
