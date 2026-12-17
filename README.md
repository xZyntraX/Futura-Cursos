# Futura Cursos — site institucional

Site institucional responsivo desenvolvido com HTML semântico, CSS moderno e JavaScript puro organizado em módulos ES6. A identidade visual utiliza verde e branco, com uma linguagem visual contemporânea, tipografia Manrope/DM Sans, superfícies leves, cartões, hierarquia clara e componentes responsivos.

## Executar localmente

Como o projeto utiliza módulos ES6, execute-o por um servidor HTTP local. No VS Code, abra a pasta no Live Server e acesse `Home.html`. Não abra os arquivos diretamente com `file://`.

## Estrutura

```text
Futura-Cursos/
├── Home.html / About.html / Contact.html
├── assets: img/                         # imagens originais do projeto
├── css/
│   ├── base/tokens.css                  # tokens, tipografia e estilos base
│   ├── components/                      # navegação e formulários
│   ├── pages/                           # estilos específicos por página
│   ├── main.css                         # entrada compartilhada
│   └── responsive.css                   # ajustes globais responsivos
├── js/
│   ├── components/                      # navegação e notificações
│   ├── pages/                           # comportamento específico das páginas
│   ├── services/                        # lógica de formulários e integrações
│   ├── utils/                           # utilitários compartilhados
│   ├── app.js                           # ponto de entrada
│   └── vlibras.js                       # inicialização da acessibilidade VLibras
└── README.md
```

## Módulos JavaScript

- `components/navigation.js`: menu responsivo, teclado e fechamento ao navegar.
- `components/toast.js`: notificações reutilizáveis.
- `services/contact.js`: validação do formulário e preparação de mensagem para WhatsApp.
- `pages/home.js`: animações de entrada com IntersectionObserver e respeito a fallback sem suporte.
- `utils/dom.js`: utilitários gerais.
- `app.js`: composição e inicialização da aplicação.

## Formulário de contato

O formulário valida os campos e abre o WhatsApp com uma mensagem pré-preenchida. O visitante precisa confirmar o envio no próprio WhatsApp. Não existe backend nem armazenamento de dados neste projeto.

## Dependências externas

- Font Awesome 6.6.0 (ícones)
- Google Fonts (Manrope e DM Sans)
- VLibras (acessibilidade em Libras)

Bootstrap foi removido da interface para que o layout e os componentes sejam controlados pelo CSS do próprio projeto.

## Observações

Os nomes e conteúdos dos cursos foram preservados a partir do site original. A disponibilidade de turmas, preços e matrículas deve ser confirmada diretamente com a equipe da Futura Cursos.
