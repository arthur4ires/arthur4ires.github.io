# arthurair.es

Site pessoal do Arthur Aires. HTML, CSS e JavaScript puro — **sem build, sem npm**.
Publicado no GitHub Pages: todo push no `master` já vai pro ar.

## Mexer no conteúdo

Quase tudo que você vai querer mudar está em **`js/content.js`**:

| O quê | Onde |
|---|---|
| Ano de nascimento (a idade no texto se calcula sozinha) | `window.ANO_NASCIMENTO` |
| E-mail e links (GitHub, HackerOne, LinkedIn, X) | `window.PERFIL` |
| Quais fotos entram no carrossel do topo, e em que ordem | `PERFIL.heroPhotos` |
| Certificados | `PERFIL.certificacoes` |
| Vídeos do YouTube | `PERFIL.videos` |
| Tradução pro português | `window.PT` |

O texto **em inglês** fica direto no `index.html` (assim o Google lê e a página
pinta na hora). Mudou uma frase em inglês lá? Mude também a mesma chave no
`window.PT` do `content.js`.

## Adicionar fotos no carrossel

1. Jogue as fotos (do tamanho que vierem, direto da câmera) em:
   `assets/images/photos/_novas/`
2. Rode:
   ```bash
   python3 tools/photos.py
   ```
3. Abra `js/content.js` e acrescente o novo número em `PERFIL.heroPhotos`.
4. `git add -A && git commit && git push`

O script redimensiona pra 2048px, converte pra webp, numera, move pro lugar
certo e reescreve `js/photos.js` sozinho. Os originais em tamanho cheio vão pra
`../arthur4ires-fotos-originais/`, fora do repositório.

Precisa da Pillow uma vez só: `pip3 install Pillow`

## Estrutura

```
index.html              página (texto em inglês mora aqui)
404.html
css/style.css
js/content.js           ← você edita este
js/photos.js            ← gerado pelo tools/photos.py
js/app.js               idioma, carrossel, idade
tools/photos.py         pipeline de fotos
assets/images/photos/   as fotos do carrossel
assets/og.jpg           imagem de preview em link compartilhado
```
