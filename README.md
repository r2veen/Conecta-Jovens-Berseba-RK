# Conecta Jovens RK

Site do ministério de jovens da Igreja Assembleia de Deus Berseba RK.

## Sobre o projeto

O Conecta Jovens é o ministério de jovens da Igreja Assembleia de Deus Berseba RK. Este projeto é o site do ministério: um lugar para apresentar quem somos, divulgar os encontros, reunir os momentos vividos e facilitar o contato de quem quer participar.

O nome vem da ideia de conectar: unir o máximo de jovens pela Palavra de Deus. Versículo-chave: *"Eu sou a videira, vocês são os ramos."* (João 15:5)

## Objetivos

- Atrair jovens, dentro e fora da igreja, e acolher novos convertidos.
- Criar senso de comunidade e comunhão entre os jovens.
- Funcionar bem no celular, que é como a maioria das pessoas vai acessar.
- Oferecer um caminho simples de contato (Instagram e WhatsApp).
- Permitir, no futuro, que a liderança atualize eventos e fotos sem mexer em código.

## Seções do site

| Seção | Descrição | Status |
| --- | --- | --- |
| Introdução | Apresenta o ministério | Pronto |
| Conectar | Propósito do ministério e versículo-chave | Pronto |
| Acessos | Cards: Discipulado, Eventos e Contatos | Em desenvolvimento |
| Momentos | Galeria de fotos dos encontros | Planejado |
| Eventos | Agenda dos próximos encontros | Planejado |
| Contato | Links do Instagram e do grupo de WhatsApp | Parcial (o grupo ainda será criado) |

## Identidade visual

Estilo grunge: papel rasgado, textura halftone, recortes de pessoas em preto e branco com contorno branco e manchas laranja. O fundo escuro usa uma imagem abstrata em laranja e preto.

| Cor | Código | Uso |
| --- | --- | --- |
| Preto Obsidiana | `#0C0C0C` | Fundo e base dos recortes |
| Laranja Vibrante | `#FF991C` | Manchas grunge, estrelas, efeitos de luz e fumaça, destaques |
| Branco Alabastro / Branco Fosco | `#F5EFE6` / `#FDFBF9` | Contornos de papel rasgado e destaques em preto e branco halftone |

Tipografia: Roboto Mono no texto. Nos títulos, uma fonte condensada e pesada (Anton, a confirmar).

## Tecnologias

- **Front end (atual):** HTML5, CSS3 e JavaScript puro, sem frameworks. Mobile first.
- **Back end (planejado):** Python, com Django ou FastAPI (a definir com o programador sênior), e banco de dados para eventos e fotos.
- **Versionamento:** Git e GitHub (repositório privado).
- **Publicação:** domínio e hospedagem a definir.

## Estrutura de pastas

```
Conecta-Jovens-Berseba-RK/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
├── fonts/          (a criar, se usarmos fontes locais)
└── README.md
```

Nomes de pastas e arquivos sempre em minúsculo e sem espaços.

## Como rodar localmente

O front end é estático, então não precisa instalar nada:

1. Clone o repositório: `git clone <url-do-repositorio>`
2. Abra a pasta no VS Code.
3. Com a extensão Live Server, clique em "Go Live". O site abre em `http://127.0.0.1:5500`.

Se preferir, basta abrir o `index.html` no navegador.

## Roadmap

1. **Fase 1, front end estático:** seções, cards, galeria e eventos com conteúdo escrito direto no HTML, mobile first e imagens otimizadas.
2. **Fase 2, back end:** API em Python e banco de dados para eventos e fotos.
3. **Fase 3, painel administrativo:** a liderança cadastra eventos e fotos sem mexer em código.
4. **Fase 4, login ou área de membros:** avaliar somente se houver necessidade real.

Antes de publicar: revisão do programador sênior, escolha do domínio e da hospedagem.

## Princípios do projeto

- **Mobile first:** pensar primeiro em telas de 360px e depois ampliar.
- **Simplicidade:** sem dependências desnecessárias e com código legível e fácil de revisar.
- **Desempenho:** imagens leves (meta de poucas centenas de KB; nenhum arquivo acima de 500 KB no repositório).
- **Acessibilidade:** `alt` descritivo nas imagens, bom contraste e áreas de toque de pelo menos 44px.

## Privacidade e cuidados

- Não versionar dados pessoais, como telefones pessoais, e-mails, senhas ou chaves.
- Publicar fotos de jovens apenas com autorização da liderança e, no caso de menores, dos responsáveis.
- Coletar o mínimo de dados possível. Dados de menores e pedidos de oração exigem cuidado (LGPD).
- O contato público deve ser feito pelo grupo ou perfil do ministério, e não por número pessoal.

## Convenções de trabalho

- Commits pequenos, com mensagem em português e no imperativo (exemplo: "Adiciona seção de eventos").
- Branch principal: `main`.

## Em aberto

- Definir o nome oficial (Conecta Jovem ou Conecta Jovens) e usar o mesmo em todo o site.
- Criar o grupo de WhatsApp do ministério e trocar o link de contato atual por ele.
- Escrever o conteúdo dos cards (Discipulado, Eventos e Contatos).
- Definir quem da liderança vai atualizar eventos e fotos.
- Escolher entre Django e FastAPI, junto com o programador sênior.
- Escolher domínio e hospedagem.

## Equipe

Ministério de Jovens da Assembleia de Deus Berseba RK. Desenvolvimento: Eduardo Levi. Revisão técnica: programador sênior (a definir).
