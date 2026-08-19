# RS Camiseteria e Comunicação Visual

Website institucional premium desenvolvido sob medida.

## Tecnologias
- **HTML5**: Estrutura semântica e acessível.
- **CSS3**: Layout com Grid/Flexbox, Variáveis nativas (Custom Properties), Animações (respeitando prefers-reduced-motion) e Responsividade extrema. Não utiliza frameworks.
- **JavaScript (Vanilla)**: Manipulação de DOM, IntersectionObserver (alta performance para animações), validação de formulário customizada e lógica de Lightbox/Modais.

## Como Executar
1. O projeto não depende de Node.js, NPM ou servidores backend complexos.
2. Basta abrir o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Firefox, Safari).
3. Para testar via Live Server (VS Code): Clique com o botão direito no `index.html` e selecione "Open with Live Server".

## Substituição de Imagens (Placeholders)
O site utiliza blocos estilizados caso as imagens não sejam carregadas. Para aplicar imagens reais:
- Adicione as imagens na respectiva pasta (ex: `/assets/produtos/camiseta-preta.jpg`).
- No arquivo `index.html`, substitua as `divs` com as classes `.placeholder-img`, `.card-img-placeholder`, etc., por tags `<img>`.
- Para o visual do **Hero**, recomenda-se utilizar imagens em formato `.png` ou `.webp` com fundo transparente.

## Configuração do WhatsApp
Para ativar as funções de disparo pro WhatsApp, abra o arquivo `js/script.js` e altere a constante na linha 8:
```javascript
const WHATSAPP_NUMBER = '5500000000000'; // Insira o DDI, DDD e Número