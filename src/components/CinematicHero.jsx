import { useRef } from "react";
import { Icon, imageUrl } from "./UI.jsx";
import { entrancePortraitQuery, finishEntrance, useEntrance } from "../useEntrance.js";

function Facade({ className, priority }) {
  return (
    <picture className={className}>
      <source media={entrancePortraitQuery} srcSet={imageUrl("fachada-vertical.webp")} width={941} height={1672} />
      <img className="hero-image" src={imageUrl("fachada.webp")} width={1672} height={941} alt="" fetchPriority={priority} />
    </picture>
  );
}

export function CinematicHero({ enabled, revealed, onReveal, onBook }) {
  const hero = useRef(null);
  useEntrance(hero, enabled, onReveal);

  return (
    <section className={`hero${enabled ? " hero--cinema" : ""}`} id="inicio" ref={hero} aria-labelledby="hero-title">
      {enabled ? (
        <div className="entrance-visual" aria-hidden="true">
          <picture className="entrance-lobby">
            <source media={entrancePortraitQuery} srcSet={imageUrl("recepcao-compacta.webp")} width={1260} height={709} />
            <img src={imageUrl("recepcao.webp")} alt="" width={1672} height={941} fetchPriority="high" />
          </picture>
          <div className="entrance-wall">
            <Facade className="entrance-matte" priority="low" />
          </div>
        </div>
      ) : <Facade className="hero-media" priority="high" />}
      <div className="hero-shade" />
      {enabled && (
        <div className="entrance-guide" inert={revealed}>
          <p className="entrance-location">Villa Serena <span>Serra da Mantiqueira</span></p>
          <button className="entrance-skip" type="button" onClick={() => finishEntrance(true)}>
            Pular introdução <Icon name="diagonal" />
          </button>
          <div className="entrance-cue scroll-cue" aria-hidden="true">
            <span>Role para sair da recepção</span><Icon name="down" />
          </div>
        </div>
      )}
      <div className="hero-content" inert={!revealed}>
        <p className="eyebrow hero-kicker"><span /> Serra da Mantiqueira, Brasil <span /></p>
        <h1 id="hero-title" tabIndex={-1}>O luxo de<br /><em>desacelerar.</em></h1>
        <p className="hero-description">Uma pousada boutique entre montanhas,<br className="desktop-break" /> onde o tempo convida a ficar.</p>
        <a className="button button--cream" href="#contato" onClick={onBook}>Planejar minha estadia <Icon name="diagonal" /></a>
      </div>
      <a className="hero-scroll scroll-cue" href="#pousada" inert={!revealed}>
        <span>Descubra a Villa</span><Icon name="down" />
      </a>
    </section>
  );
}
