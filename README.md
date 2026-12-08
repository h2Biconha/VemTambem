# Vem Também — turismo de experiências

Site de turismo receptivo na região do Campo das Vertentes, com experiências em São João del-Rei, Tiradentes e na Serra de São José.

## O que o site reúne

- Roteiros de natureza, história e cultura, incluindo uma caça ao tesouro para famílias
- Mapa interativo da região
- Notícias, artigos de parceiros, relatos de viajantes e perguntas frequentes
- Informações sobre a equipe e formas de contato
- Solicitação de um guia regional pelo WhatsApp
- Conteúdo para Instagram integrado ao site
- Área administrativa para manter o conteúdo do site

As páginas e os conteúdos dos passeios são carregados a partir dos módulos locais em `src/config` e `src/content`.

## Tecnologias

- Next.js 16 com App Router
- React 19 e TypeScript
- Tailwind CSS 4
- Framer Motion e Lucide React

## Executar localmente

Requisitos: Node.js e npm.

```sh
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Verificações

```sh
npm run lint
npm run build
```

## Estrutura

- `src/app/`: páginas e rotas do site
- `src/components/`: componentes reutilizáveis
- `src/config/`: configurações de empresa, guias e artigos
- `src/content/`: conteúdo das experiências, notícias e depoimentos
- `public/`: imagens e arquivos públicos
