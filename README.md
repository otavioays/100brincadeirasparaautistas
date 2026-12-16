# 100brincadeirasparaautistas

Landing page estática para o **Brincar para Desenvolver**: 100 brincadeiras educativas para crianças autistas, 56 páginas e 10 folhas imprimíveis. Oferta de R$ 19,90, pagamento único.

## Publicação
- Hospedagem estática (GitHub Pages, Cloudflare Pages, Netlify etc.): diretório raiz, sem comando de build.
- Para GitHub Pages: Settings → Pages → Deploy from a branch → main / (root).
- Não publique o PDF integral no repositório público; apenas as amostras já incluídas.

## Checkout
Edite `checkout.js` e informe a URL HTTPS real do produto, por exemplo a URL configurada na plataforma de pagamento. Enquanto o campo estiver vazio, os CTAs mostram uma mensagem honesta de que o checkout ainda não foi configurado; não cobram nem coletam dados.

Antes de enviar tráfego real, valide checkout, entrega do PDF, termos e informações comerciais e obtenha revisão especializada do material. A capa do mockup colorido é uma proposta visual diferente da capa original do PDF.

## Identidade visual
Adaptação do NOIR Design System fornecido: família Jost/Cinzel, navegação glass, transparência e gradientes, superfícies folio, CTAs com preenchimento animado, hierarquia editorial e movimento leve. Paleta adaptada para educação infantil. Não usa dependências externas nem WebGL. Respeita prefers-reduced-motion.

O arquivo PNG original enviado no repositório permanece intacto. `assets/mockup.webp` é uma versão WebP otimizada da mesma imagem (com transparência); demais imagens são páginas/ilustrações exportadas do próprio e-book. A página contém apenas exemplos selecionados, não o produto integral.
