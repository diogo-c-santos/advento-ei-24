# Prenda de Natal para a CF — Aluviões de EI (Aveiro)

Site estático (HTML, CSS e JS puro) feito em conjunto pelos **Aluviões de Engenharia Informática da Universidade de Aveiro** para a nossa querida **Comissão de Faina (CF)**.

**Site online:** https://diogo-c-santos.github.io/advento-ei-24/

---

## Estrutura do Repositório

```text
.
├── index.html          # Página principal
├── README.md           # Este guia
├── dados/              # Conteúdos editáveis (sem mexer no código/layout)
│   ├── config.js       # Carta coletiva, música, palavras das luzes e link do jogo FNAF
│   ├── dedicatorias.js # Mensagens de Natal dos Aluviões para a CF
│   ├── fotos.js        # Lista de fotografias e legendas do mural
│   └── prendas.js      # Calendário com todas as prendas do Advento (dias 1–24)
├── fotos/              # Fotografias do mural
├── css/                # Estilos (styles.css, prendas.css, enfeites.css)
├── js/                 # Lógica (script.js, prendas.js, recado.js)
└── assets/
    ├── audio/          # Música de fundo (musica-natal.mp3)
    ├── enfeites/       # Ilustrações SVG (Costa Nova, neve, autocolantes)
    └── icons/          # Favicons e imagem de partilha (partilha.jpg)
```

---

## Como contribuir

- **Adicionar foto:** coloca a imagem em `fotos/` e acrescenta um bloco em `dados/fotos.js`.
- **Adicionar mensagem de Natal:** acrescenta um bloco em `dados/dedicatorias.js`.
- **Editar a carta, música ou link do jogo FNAF:** edita `dados/config.js`.
- **Editar prendas do calendário:** edita `dados/prendas.js`.
