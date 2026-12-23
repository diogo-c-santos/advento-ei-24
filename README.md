# Prenda de Natal para a CF — Aluviões de EI (Aveiro)

Um site de página única, **100% estático** (HTML, CSS e JS puro), feito em conjunto pelos **Aluviões de Engenharia Informática da Universidade de Aveiro** para a nossa querida **Comissão de Faina (CF / Patrões)**.

Funciona tanto diretamente no **GitHub Pages** como abrindo o `index.html` localmente no computador.

---

## Como contribuir em 2 minutos (GitHub)

Todos os conteúdos editáveis estão separados dentro da pasta `dados/` — não precisas de mexer no `index.html`, no `styles.css` nem no `script.js`!

### 1. Adicionar fotografias ao Mural
1. Podes usar o botão **“+ Adicionar Foto”** diretamente no site para pré-visualizar logo como fica no mural e gerar o código pronto a copiar.
2. No repositório GitHub:
   - Faz upload da fotografia para a pasta **`fotos/`** (ex.: `fotos/jantar1.jpg`).
   - Abre **`dados/fotos.js`**, cola o bloco gerado no fim da lista `window.FAINA_FOTOS = [ ... ];` e faz *Commit* / *Pull Request*.

Categorias disponíveis:
- `'faina'` — Faina
- `'jantares'` — Jantares
- `'patroes'` — Com os Patrões
- `'outros'` — Outros

### 2. Deixar uma dedicatória para a CF
1. No site, clica em **“+ Deixar a minha dedicatória”** para pré-visualizar o teu postal e copiar o código pronto.
2. Abre **`dados/dedicatorias.js`**, cola o bloco no fim de `window.FAINA_DEDICATORIAS = [ ... ];` e faz *Commit* / *Pull Request*.

### 3. Rever a Carta, a Música ou o Link do Jogo (FNAF)
Tudo está em **`dados/config.js`**:
- **Carta coletiva:** edita `carta` (saudação, parágrafos e assinatura).
- **Música de fundo:** coloca um ficheiro chamado **`musica-natal.mp3`** na raiz do repositório (mesma pasta que `index.html`).
- **Link do jogo modificado de FNAF:** substitui `'[COLAR_AQUI_O_LINK_DE_TRANSFERENCIA]'` em `surpresaFinal.linkTransferencia`.
- **Link do repositório GitHub (opcional):** preenche `githubRepo` para que os modais mostrem um atalho direto para abrir os ficheiros no GitHub.

### 4. Rever as legendas das 4 fotos iniciais
As fotos iniciais (`1.jpeg`, `2.jpeg`, `3.jpeg`, `4.jpeg`) estão na raiz e listadas no topo de **`dados/fotos.js`** com o comentário `// <-- Rever/editar legenda`.

---

## Como publicar no GitHub Pages
1. Cria um repositório no GitHub e envia todos os ficheiros desta pasta.
2. Vai a **Settings → Pages**.
3. Em **Build and deployment**, escolhe **Deploy from a branch**, seleciona `main` e a pasta `/ (root)`.
4. Guarda e o site fica online em poucos segundos!
