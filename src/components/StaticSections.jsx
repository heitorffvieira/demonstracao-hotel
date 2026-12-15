import { villa } from "../conteudo.js";
import { Icon, imageUrl } from "./UI.jsx";

export function Intro() {
  return (
    <section
      className="section intro shell"
      id="pousada"
      aria-labelledby="intro-title"
    >
      <div className="intro-copy" data-reveal>
        <p className="eyebrow eyebrow--line">A Villa Serena</p>
        <h2 id="intro-title">
          O sossego tem
          <br />
          <em>endereço.</em>
        </h2>
        <p>
          Entre araucárias e montanhas, a Villa Serena acolhe quem vem em busca
          de dias mais tranquilos. A madeira, a pedra e a luz da serra dão o tom
          da casa.
        </p>
        <p>
          Comece a manhã com café passado na hora. Passe a tarde entre o jardim
          e a piscina. Aqui, o melhor plano é ter tempo.
        </p>
        <a className="text-link" href="#acomodacoes">
          Encontre sua suíte <Icon name="arrow" />
        </a>
      </div>
      <figure className="intro-figure" data-reveal>
        <div className="photo parallax-frame">
          <img
            data-parallax
            src={imageUrl("villa.webp")}
            width="1200"
            height="900"
            alt="Fachada de madeira e pedra da Villa Serena cercada por jardins"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption>
          <Icon name="pin" /> Santo Antônio do Pinhal · SP
        </figcaption>
      </figure>
    </section>
  );
}

export function Amenities() {
  return (
    <section
      className="amenities"
      id="servicos"
      aria-labelledby="amenities-title"
    >
      <div className="amenities-photo parallax-frame">
        <img
          data-parallax
          src={imageUrl("piscina.webp")}
          width="720"
          height="720"
          alt="Piscina de pedra entre árvores e folhagens da serra"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="amenities-copy">
        <div data-reveal>
          <p className="eyebrow eyebrow--line">À disposição dos hóspedes</p>
          <h2 id="amenities-title">
            Seu dia, <em>no seu ritmo.</em>
          </h2>
        </div>
        <div className="amenity-grid">
          <article data-reveal>
            <Icon name="cup" />
            <h3>Café artesanal</h3>
            <p>
              Pães, bolos da casa e café coado para começar a manhã sem pressa.
            </p>
          </article>
          <article data-reveal>
            <Icon name="pool" />
            <h3>Piscina ao ar livre</h3>
            <p>
              Um mergulho entre as árvores e espreguiçadeiras para aproveitar o
              sol.
            </p>
          </article>
          <article data-reveal>
            <Icon name="leaf" />
            <h3>Jardins e lazer</h3>
            <p>
              Caminhos entre samambaias, cantos de leitura e espaço para
              brincar.
            </p>
          </article>
          <article data-reveal>
            <Icon name="hands" />
            <h3>Cuidado de perto</h3>
            <p>
              Uma equipe que conhece a região e ajuda a planejar cada passeio.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Region() {
  return (
    <section
      className="section region-section"
      id="experiencias"
      aria-labelledby="region-title"
    >
      <div className="shell region">
        <figure className="region-figure" data-reveal>
          <div className="photo parallax-frame">
            <img
              data-parallax
              src={imageUrl("serra.webp")}
              width="720"
              height="720"
              alt="Camadas de montanhas e névoa ao amanhecer em uma paisagem ilustrativa da Mantiqueira"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            Serra da Mantiqueira <span>São Paulo · Brasil</span>
          </figcaption>
        </figure>
        <div data-reveal>
          <p className="eyebrow eyebrow--line">Explore a região</p>
          <h2 id="region-title">
            A serra <em>lá fora.</em>
          </h2>
          <p>
            Em Santo Antônio do Pinhal, cada saída pode virar um passeio
            diferente. Escolha por onde começar.
          </p>
          <div className="attraction-list">
            {villa.roteiros.map(({ nome, descricao, link }) => (
              <details className="attraction" key={nome}>
                <summary>{nome}</summary>
                <p>{descricao}</p>
                <a
                  className="text-link"
                  href={link}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Ver ${nome} no mapa`}
                >
                  Ver no mapa <Icon name="diagonal" />
                </a>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ onBook }) {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div data-reveal>
          <p className="eyebrow eyebrow--line">Localização e reservas</p>
          <h2 id="contact-title">
            A serra <em>espera por você.</em>
          </h2>
          <a className="button button--cream" href="#contato" onClick={onBook}>
            <Icon name="whatsapp" /> Reservar pelo WhatsApp{" "}
            <Icon name="diagonal" />
          </a>
        </div>
        <div className="contact-location" data-reveal>
          <Icon name="pin" />
          <h3>Santo Antônio do Pinhal</h3>
          <p>Serra da Mantiqueira · São Paulo</p>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&amp;query=Santo+Ant%C3%B4nio+do+Pinhal+SP"
            target="_blank"
            rel="noopener"
          >
            Ver região no mapa <Icon name="diagonal" />
          </a>
          <p className="demo-note">
            Pousada fictícia. Localização de referência e atendimento
            demonstrativo.
          </p>
        </div>
      </div>
    </section>
  );
}
