import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { villa } from "./conteudo.js";
import { IconSymbols } from "./components/IconSymbols.jsx";
import { Footer, Header } from "./components/UI.jsx";
import { Amenities, Contact, Intro, Region } from "./components/StaticSections.jsx";
import { CinematicHero } from "./components/CinematicHero.jsx";
import { Gallery, Rooms, Testimonials } from "./components/InteractiveSections.jsx";
import { BookingDialog, GalleryDialog, MobileMenu, RoomDialog } from "./components/Dialogs.jsx";
import { finishEntrance } from "./useEntrance.js";
import { useMotion } from "./useMotion.js";

export default function App() {
  const main = useRef(null);
  const opener = useRef(null);
  const [panel, setPanel] = useState(null);
  const [room, setRoom] = useState(null);
  const [suiteId, setSuiteId] = useState("");
  const [photoIndex, setPhotoIndex] = useState(0);
  const directLink = useRef(Boolean(window.location.hash));
  const [cinemaEnabled, setCinemaEnabled] = useState(() => !directLink.current && window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const entranceComplete = !cinemaEnabled || heroRevealed;
  useMotion(main, cinemaEnabled);

  useEffect(() => {
    if (directLink.current) return;
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = (event) => {
      setHeroRevealed(false);
      setCinemaEnabled(event.matches);
    };
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (panel || !opener.current) return;
    opener.current.focus({ preventScroll: true });
    opener.current = null;
  }, [panel]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 761px)");
    const closeMenu = (event) => {
      if (event.matches) setPanel((current) => current === "menu" ? null : current);
    };
    wide.addEventListener("change", closeMenu);
    return () => wide.removeEventListener("change", closeMenu);
  }, []);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

  function openPanel(name, trigger) {
    if (!panel) opener.current = trigger;
    setPanel(name);
  }

  function openBooking(event, preferredSuite = "") {
    event.preventDefault();
    setSuiteId(preferredSuite);
    openPanel("booking", event.currentTarget);
  }

  function openRoom(event, selectedRoom) {
    setRoom(selectedRoom);
    openPanel("room", event.currentTarget);
  }

  function openGallery(event, index) {
    setPhotoIndex(index);
    openPanel("gallery", event.currentTarget);
  }

  function changePhoto(delta) {
    const total = villa.galeria.length;
    setPhotoIndex((current) => (current + delta + total) % total);
  }

  const dismiss = () => setPanel(null);
  const goHome = (event) => {
    if (finishEntrance()) event.preventDefault();
  };
  return (
    <>
      <IconSymbols />
      <a className="skip-link" href="#inicio" onClick={(event) => { if (finishEntrance(true)) event.preventDefault(); }}>Ir para o conteúdo</a>
      <Header concealed={!entranceComplete} onHome={goHome} onBook={openBooking} onOpenMenu={(event) => openPanel("menu", event.currentTarget)} />
      <main id="conteudo" ref={main}>
        <CinematicHero enabled={cinemaEnabled} revealed={entranceComplete} onReveal={setHeroRevealed} onBook={openBooking} />
        <Intro />
        <Rooms onOpenRoom={openRoom} />
        <Amenities />
        <Gallery onOpenGallery={openGallery} />
        <Region />
        <Testimonials />
        <Contact onBook={openBooking} />
      </main>
      <Footer onHome={goHome} />
      <MobileMenu open={panel === "menu"} onDismiss={dismiss} onBook={openBooking} />
      <RoomDialog room={panel === "room" ? room : null} onDismiss={dismiss} onBook={openBooking} />
      <BookingDialog open={panel === "booking"} onDismiss={dismiss} suiteId={suiteId} onSelectSuite={setSuiteId} />
      <GalleryDialog open={panel === "gallery"} index={photoIndex} onDismiss={dismiss} onChange={changePhoto} />
    </>
  );
}
