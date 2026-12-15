# Pousada Villa Serena em React

Demonstração comercial da Crystal Code. A pousada, as fotografias da propriedade e os depoimentos são fictícios. Santo Antônio do Pinhal, em São Paulo, é a referência geográfica.

## Visualizar

Extraia o ZIP inteiro e abra `visualizar/index.html` em um navegador moderno. Essa versão inclui React, GSAP, as fontes e as imagens. Os links de mapa e WhatsApp abrem serviços externos.

## Trabalhar no código

Com Node.js 22.12 ou superior, execute na pasta do projeto:

```shell
npm ci
npm run dev
```

Use `npm run build` para gerar a versão de publicação em `dist/` e `npm run preview` para conferi-la. Use `npm run build:local` para gerar novamente a versão que abre direto pelo arquivo HTML. [Guia de build do Vite](https://vite.dev/guide/build)

## Adaptar a demonstração

- `src/conteudo.js` reúne suítes, capacidades, comodidades, galeria, atrações, depoimentos e número de WhatsApp.
- `src/components/` reúne as seções React, cartões, navegação, controles e diálogos.
- `src/useMotion.js` configura as revelações e o parallax das seções com GSAP e ScrollTrigger. [Documentação do ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- `public/styles.css` reúne a paleta, a tipografia Poppins e as regras de layout. `public/assets/` contém as fotografias WebP, o símbolo da marca e os arquivos de fonte com sua licença.

O formulário de WhatsApp está em modo demonstrativo. Para o atendimento de uma pousada real, preencha `whatsapp` em `src/conteudo.js` com o número comercial em formato internacional, usando apenas dígitos. Revise os avisos demonstrativos, as informações de contato e a meta tag `robots` antes de publicar. [Documentação do WhatsApp](https://faq.whatsapp.com/5913398998672934/?locale=pt_BR)

Os passeios usam como referência os [pontos de visitação de Santo Antônio do Pinhal](https://pinhalnet.com/category/pontos-de-visitacao/). As imagens da demonstração foram geradas com ImageGen e estão disponíveis em `public/assets/images/`.

## Abertura cinematográfica

`src/components/CinematicHero.jsx` monta as vistas da recepção e da fachada. `src/useEntrance.js` controla a projeção da entrada e do interior em profundidades diferentes. Essas coordenadas correspondem aos limites do vão da porta em cada fotografia. Se trocar as fotos, ajuste `optics` para que o recorte acompanhe os batentes. A página tem enquadramentos independentes para paisagem e retrato.

O ScrollTrigger mantém o enquadramento na tela enquanto o visitante recua pela entrada e libera a rolagem normal quando a seção principal está montada. A abertura pode ser pulada e é omitida quando o dispositivo pede movimento reduzido ou quando o endereço já aponta para uma seção.

### Imagens da abertura

As imagens foram geradas com a ferramenta integrada ImageGen. Os arquivos WebP ficam em `public/assets/images/`.

### Fachada horizontal

fachada.webp

undefined

### Recepção

recepcao.webp e recepcao-compacta.webp

undefined

### Fachada vertical

fachada-vertical.webp

undefined
