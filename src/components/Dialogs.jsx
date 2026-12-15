import { useLayoutEffect, useRef, useState } from "react";
import { villa } from "../conteudo.js";
import { Icon, IconButton, Navigation, Photo, SlideControls, imageUrl } from "./UI.jsx";

function Modal({ open, onDismiss, children, className, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector("[data-close]")?.focus({ preventScroll: true });
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onDismiss();
  }

  return (
    <dialog
      ref={ref} className={`panel ${className}`} onClick={handleBackdrop}
      onCancel={(event) => { event.preventDefault(); onDismiss(); }} {...props}
    >
      {children}
    </dialog>
  );
}

function CloseButton({ label, onDismiss, className }) {
  return <IconButton icon="close" label={label} onClick={onDismiss} className={className} data-close />;
}

export function MobileMenu({ open, onDismiss, onBook }) {
  return (
    <Modal open={open} onDismiss={onDismiss} className="menu-panel" id="menu-mobile" aria-labelledby="menu-title">
      <div className="panel-top">
        <h2 className="eyebrow" id="menu-title">{villa.nome}</h2>
        <CloseButton label="Fechar menu" onDismiss={onDismiss} />
      </div>
      <Navigation variant="mobile" onNavigate={onDismiss} />
      <a className="button button--dark" href="#contato" onClick={onBook}><Icon name="whatsapp" /> Reservar <Icon name="diagonal" /></a>
    </Modal>
  );
}

export function RoomDialog({ room, onDismiss, onBook }) {
  return (
    <Modal open={Boolean(room)} onDismiss={onDismiss} className="room-panel" id="detalhes-suite" aria-labelledby="room-title">
      {room && (
        <>
          <div className="room-panel-photo"><Photo image={room} loading="eager" /></div>
          <CloseButton label="Fechar detalhes da suíte" onDismiss={onDismiss} className="floating-close" />
          <div className="room-panel-copy">
            <p className="eyebrow eyebrow--line">Acomodações</p>
            <h2 id="room-title">{room.nome}</h2>
            <p>{room.descricao}</p>
            <ul className="room-features">{room.comodidades.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="button button--dark" href="#contato" onClick={(event) => onBook(event, room.id)}>
              Consultar esta suíte <Icon name="diagonal" />
            </a>
          </div>
        </>
      )}
    </Modal>
  );
}

function dateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function nextDay(value) {
  const [year, month, day] = value.split("-").map(Number);
  return dateValue(new Date(year, month - 1, day + 1, 12));
}

const maxCapacity = Math.max(...villa.suites.map(({ capacidade }) => capacidade));
const guestCounts = Array.from({ length: maxCapacity }, (_, index) => index + 1);
const phone = villa.whatsapp.trim();

export function BookingDialog({ open, onDismiss, suiteId, onSelectSuite }) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(Math.min(2, maxCapacity));
  const suite = villa.suites.find(({ id }) => id === suiteId);
  const limit = suite?.capacidade ?? maxCapacity;
  const guestCount = Math.min(guests, limit);
  const today = dateValue(new Date());
  const minDeparture = nextDay(arrival >= today ? arrival : today);

  useLayoutEffect(() => {
    setGuests((current) => Math.min(current, limit));
  }, [limit]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    form.elements.chegada.min = dateValue(new Date());
    if (!form.reportValidity()) return;
    const displayDate = (value) => value.split("-").reverse().join("/");
    const message = [
      `${phone ? "" : "[Demonstração Villa Serena] "}Olá! Gostaria de consultar disponibilidade na ${villa.nome}.`,
      `Chegada: ${displayDate(arrival)}`,
      `Saída: ${displayDate(departure)}`,
      `Acomodação: ${suite?.nome ?? "Sem preferência"}`,
      `Hóspedes: ${guestCount}`,
    ].join("\n");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <Modal open={open} onDismiss={onDismiss} className="booking-panel" id="reserva" aria-labelledby="booking-title">
      <div className="panel-top">
        <p className="eyebrow eyebrow--line">Reservas diretas</p>
        <CloseButton label="Fechar reservas" onDismiss={onDismiss} />
      </div>
      <h2 id="booking-title">Planeje <em>sua estadia.</em></h2>
      <p>Escolha as datas e monte sua consulta de disponibilidade.</p>
      <form onSubmit={handleSubmit}>
        <div className="booking-dates">
          <label>Chegada<input type="date" name="chegada" required min={today} value={arrival} onChange={(event) => setArrival(event.target.value)} /></label>
          <label>Saída<input type="date" name="saida" required min={minDeparture} value={departure} onChange={(event) => setDeparture(event.target.value)} /></label>
        </div>
        <label>Acomodação
          <select name="suite" value={suiteId} onChange={(event) => onSelectSuite(event.target.value)}>
            <option value="">Sem preferência</option>
            {villa.suites.map((item) => <option value={item.id} key={item.id}>{item.nome}</option>)}
          </select>
        </label>
        <label>Hóspedes
          <select name="hospedes" value={guestCount} onChange={(event) => setGuests(Number(event.target.value))}>
            {guestCounts.map((count) => (
              <option key={count} value={count} disabled={count > limit}>{count === 1 ? "1 hóspede" : `${count} hóspedes`}</option>
            ))}
          </select>
        </label>
        <p className="demo-note" id="booking-notice">
          {phone ? "Confira os dados antes de abrir a conversa com a pousada." : "Fluxo demonstrativo. O WhatsApp abrirá com uma mensagem de exemplo para você escolher um destinatário."}
        </p>
        <button className="button button--dark" type="submit" aria-describedby="booking-notice"><Icon name="whatsapp" /> Continuar para o WhatsApp <Icon name="diagonal" /></button>
      </form>
    </Modal>
  );
}

export function GalleryDialog({ open, index, onDismiss, onChange }) {
  const photo = villa.galeria[index];
  function handleKeys(event) {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    onChange(event.key === "ArrowLeft" ? -1 : 1);
  }
  return (
    <Modal open={open} onDismiss={onDismiss} className="lightbox" id="galeria-ampliada" aria-labelledby="lightbox-title" onKeyDown={handleKeys}>
      <div className="panel-top">
        <h2 className="eyebrow" id="lightbox-title">Galeria da Villa Serena</h2>
        <CloseButton label="Fechar galeria" onDismiss={onDismiss} />
      </div>
      {open && (
        <figure>
          <img src={imageUrl(photo.imagem)} alt={photo.alt} />
          <figcaption aria-live="polite">{photo.nome}</figcaption>
        </figure>
      )}
      <SlideControls
        className="lightbox-controls" label="Navegar entre fotos" previous="Foto anterior" next="Próxima foto"
        index={index} total={villa.galeria.length} onChange={onChange}
      />
    </Modal>
  );
}
