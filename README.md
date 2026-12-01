# Dr. Diego Matos — Clínica e Neurologia Veterinária

Site institucional do **Dr. Diego Matos**, médico veterinário com atendimento
domiciliar e neurologia clínica em **Campo Grande - MS**. Construído para ser
publicado como **um único `index.html`** dentro de um bloco “Incorporar código”
do Google Sites, com assets servidos pelo jsDelivr a partir de uma tag imutável.

## Conteúdo

- Marca: **Dr. Diego Matos** · Médico Veterinário
- Nome completo: **Diego Matos da Silva**
- CRMV: **CRMV-MS 6849**
- WhatsApp: **(67) 9332-1889** (`556793321889`)
- Instagram: [@diegoneurovet](https://www.instagram.com/diegoneurovet)
- Atendimento: **Campo Grande - MS**, com agendamento prévio
- Pets: **cães e gatos**
- Serviços: consulta clínica geral, consulta neurológica, vacinação, coleta de
  exames e atestado de viagem; neurologia clínica volante para clínicas
  parceiras, com laudo neurológico e contra-referência
- Formação: residência em clínica médica, pós-graduação em neurologia
  veterinária e mestrado em andamento na UFMS
- **Sem vídeos nesta versão**

## Estrutura

```
assets/fonts/          fontes locais licenciadas (WOFF2)
assets/img/art/        ilustrações SVG recoloridas
assets/img/brand/      logo completo (SVG) e mark (PNG)
assets/img/client/     fotos do hero e do Sobre
assets/img/social/     imagem OG 1200×630
src/                   fonte do site (HTML, CSS, JS)
_tools/build.mjs       build do dist + embed para Google Sites
dist/                  build de produção (gerado)
```

## Paleta

A paleta aplicada está em [`PALETA.md`](PALETA.md) e em `src/css/tokens.css`:
navy `#163052`, dourado `#B08A4F`, creme `#F7F3EA` e azul-aço `#5F8BA9`.

## Build local

```bash
node _tools/build.mjs --local
```

Gera `dist/preview.html`, que usa os assets locais e serve para revisão.

## Publicação

1. Crie o repositório público `MLCodeSolutions/diego-matos-vet`.
2. Rode o build de produção com a tag:
   `node _tools/build.mjs --owner=MLCodeSolutions --repo=diego-matos-vet --tag=v1.0.0`
3. Commit de `dist/`, crie a tag `v1.0.0` e faça push de `main` e das tags.
4. Confira **todos** os assets no jsDelivr (index, fontes, fotos, SVGs, OG,
   favicon). Se algum 404 persistir após purge, crie `v1.0.1` e repita.
5. No Google Sites, use **Incorporar código** e cole o conteúdo de
   `dist/embed.html` (recomendado) ou de `dist/index.html`. O jsDelivr entrega
   `.html` como `text/plain`; a URL direta não renderiza o site.

## Pendências

- As fotos do topo e do Sobre vieram do mesmo arquivo; usar recortes diferentes
  e pedir uma foto extra.
- O número **(67) 9332-1889** tem 8 dígitos após o DDD. O link `wa.me` foi
  testado e abriu o perfil correto; revalidar antes de publicar.
- Neurologia clínica volante é um atendimento B2B para clínicas parceiras, fora
  do wizard domiciliar.
- Confirmar autorização de uso das fotos.
- E-mail, preços e depoimentos não foram informados e não foram inventados.
- Sem vídeos: não há seção de dicas nesta versão.

## Segurança

Nunca commite tokens ou `.env`. Use `gh auth login` ou uma variável de ambiente
one-shot para publicar.
