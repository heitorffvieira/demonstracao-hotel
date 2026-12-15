import { useEffect, useState } from "react";
import { villa } from "../conteudo.js";

export const imageUrl = (file) => `./assets/images/${file}`;

export function Icon({ name, className = "icon" }) {
  return <svg className={className} aria-hidden="true"><use href={`#${name}`} /></svg>;
}

export function Photo({ image, decorative = false, ...props }) {
  return (
    <img
      src={imageUrl(image.imagem)}
      alt={decorative ? "" : image.alt}
      width={image.largura ?? 720}
      height={image.altura ?? 720}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}

export function IconButton({ label, icon, className = "", ...props }) {
  return (
    <button type="button" className={`icon-button ${className}`.trim()} aria-label={label} {...props}>
      <Icon name={icon} />
    </button>
  );
}

export function SlideControls({ className, label, previous, next, index, total, onChange }) {
  return (
    <div className={className} role="group" aria-label={label}>
      <IconButton label={previous} icon="left" onClick={() => onChange(-1)} />
      <span className="slide-counter">{index + 1} / {total}</span>
      <IconButton label={next} icon="arrow" onClick={() => onChange(1)} />
    </div>
  );
}

const navigation = [
  ["pousada", "A pousada"],
  ["acomodacoes", "Acomodações"],
  ["galeria", "Galeria"],
  ["experiencias", "Experiências"],
  ["contato", "Contato"],
];

export function Navigation({ variant, onNavigate }) {
  const desktop = variant === "desktop";
  const footer = variant === "footer";
  const items = desktop ? navigation : footer ? navigation.slice(0, 3) : [
    ...navigation.slice(0, 2), ["servicos", "Serviços"], ...navigation.slice(2),
  ];
  const label = desktop ? "Navegação principal" : footer ? "Navegação do rodapé" : "Navegação no celular";
  return (
    <nav className={desktop ? "desktop-nav" : undefined} aria-label={label}>
      {items.map(([target, text]) => <a key={target} href={`#${target}`} onClick={onNavigate}>{text}</a>)}
    </nav>
  );
}

function Brand({ onHome }) {
  return (
    <a className="brand" href="#inicio" onClick={onHome}>
      <Icon name="mark" className="brand-mark" />
      <span><span className="brand-name">{villa.nome}</span>{" "}<span className="brand-type">Pousada boutique</span></span>
    </a>
  );
}

export function Header({ concealed, onHome, onBook, onOpenMenu }) {
  const [solid, setSolid] = useState(() => window.scrollY > 28);
  useEffect(() => {
    const handleScroll = () => setSolid(window.scrollY > 28);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className={`site-header${solid ? " is-solid" : ""}${concealed ? " is-concealed" : ""}`} id="cabecalho" inert={concealed}>
      <div className="header-inner">
        <Brand onHome={onHome} />
        <Navigation variant="desktop" />
        <a className="button button--header" href="#contato" onClick={onBook}><Icon name="whatsapp" /> Reservar</a>
        <IconButton className="menu-toggle" label="Abrir menu" icon="menu" aria-haspopup="dialog" aria-controls="menu-mobile" onClick={onOpenMenu} />
      </div>
    </header>
  );
}

export function Footer({ onHome }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand onHome={onHome} />
        <Navigation variant="footer" />
        <p>Demonstração comercial por <strong>Crystal Code</strong></p>
      </div>
    </footer>
  );
}
