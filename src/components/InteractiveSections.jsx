import { useState } from "react";
import { villa } from "../conteudo.js";
import { Icon, Photo, SlideControls } from "./UI.jsx";

export function Rooms({ onOpenRoom }) {
  return (
    <section className="section rooms-section" id="acomodacoes" aria-labelledby="rooms-title">
      <div className="shell">
        <div className="section-heading centered" data-reveal>
          <p className="eyebrow eyebrow--center">Acomodações</p>
          <h2 id="rooms-title">Acorde <em>na serra.</em></h2>
          <p>Três jeitos de ficar, do fim de semana a dois às férias em família.</p>
        </div>
        <div className="room-grid">
          {villa.suites.map((suite) => (
            <article className="room-card" key={suite.id} data-reveal>
              <div className="photo"><Photo image={suite} /></div>
              <div className="room-card-copy">
                <h3>{suite.nome}</h3>
                <p>{suite.resumo}</p>
                <ul className="room-meta">
                  <li><Icon name="person" /> Até {suite.capacidade} hóspedes</li>
                  <li><Icon name="bed" /> {suite.cama}</li>
                </ul>
                <button className="text-link" type="button" data-room={suite.id} aria-label={`Conhecer ${suite.nome}`} onClick={(event) => onOpenRoom(event, suite)}>
                  Conhecer suíte <Icon name="arrow" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery({ onOpenGallery }) {
  return (
    <section className="section gallery shell" id="galeria" aria-labelledby="gallery-title">
      <div className="section-heading gallery-heading" data-reveal>
        <div>
          <p className="eyebrow eyebrow--line">Galeria</p>
          <h2 id="gallery-title">Um olhar pela <em>Villa.</em></h2>
        </div>
        <button className="text-link gallery-all" type="button" onClick={(event) => onOpenGallery(event, 0)}>
          Ver todas as fotos <Icon name="diagonal" />
        </button>
      </div>
      <div className="gallery-grid">
        {villa.galeria.slice(0, 3).map((photo, index) => (
          <button className="gallery-item" type="button" key={photo.imagem} aria-label={`Ampliar: ${photo.nome}`} onClick={(event) => onOpenGallery(event, index)} data-reveal>
            <Photo image={photo} decorative />
            <span>{photo.nome} <Icon name="diagonal" /></span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = villa.depoimentos.length;
  const quote = villa.depoimentos[index];
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="shell centered quotes" data-reveal>
        <p className="eyebrow eyebrow--center">Depoimentos demonstrativos</p>
        <h2 id="testimonials-title">Memórias <em>de quem fica.</em></h2>
        <div className="quote-stage" aria-live="polite" aria-atomic="true">
          <div>
            <blockquote>“{quote.texto}”</blockquote>
            <p><strong>{quote.nome}</strong> · {quote.viagem}</p>
          </div>
        </div>
        <SlideControls
          className="quote-controls" label="Navegar entre depoimentos"
          previous="Depoimento anterior" next="Próximo depoimento"
          index={index} total={total} onChange={(delta) => setIndex((current) => (current + delta + total) % total)}
        />
      </div>
    </section>
  );
}
