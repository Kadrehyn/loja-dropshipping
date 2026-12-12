# TudoAqui Store — Loja de Dropshipping Multi-Nicho

Loja online em pt-BR com 5 nichos e 20 produtos: Eletrônicos e gadgets, Moda e acessórios, Casa e decoração, Pets, Beleza e cuidados. Com busca, filtro por nicho e carrinho com checkout simulado.

**Demonstração:** publique no GitHub Pages e acesse `https://SEU-USUARIO.github.io/loja-dropshipping/`.

## O que a loja tem

- Grade com 20 produtos, cada um com nome, preço, preço antigo riscado, descrição e imagem em emoji (sem depender de imagens externas)
- Filtros por nicho e busca por texto
- Carrinho: adicionar, remover, quantidade e total
- Seção "Como funciona o dropshipping" e FAQ
- Frete grátis em pedidos acima de R$ 149 (regra mostrada no checkout simulado)

## Como usar

### Opção 1 — Abrir no computador

Baixe o projeto e abra o arquivo `index.html` no navegador. Não precisa de servidor nem instalação.

### Opção 2 — Publicar no GitHub Pages (grátis)

1. Crie um repositório no GitHub e suba estes arquivos.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Acesse `https://SEU-USUARIO.github.io/loja-dropshipping/`.

## O checkout é uma simulação

Ao clicar em "Finalizar compra", a loja mostra o resumo do pedido e avisa que **nenhum pedido foi criado e nada foi cobrado**. Isso é de propósito: o pagamento real e o envio ainda precisam ser ligados (veja abaixo).

## O que falta para vender de verdade

1. **Pagamento (Mercado Pago):** crie uma conta no Mercado Pago, crie um link de pagamento ou integre o checkout, e ligue o botão "Finalizar compra" a ele. O cliente paga com Pix, cartão ou boleto, e o dinheiro cai na sua conta.
2. **Fornecedor:** dropshipping depende de um fornecedor confiável que envie o produto direto ao cliente. Opções comuns no Brasil: AliExpress, Dropi e fornecedores nacionais. Antes de anunciar, teste o fornecedor com um pedido seu: confira prazo, qualidade e se ele envia com rastreio.
3. **Margem e preço:** o preço de venda precisa cobrir o preço do fornecedor + frete + taxas do pagamento + sua margem. Exemplo: produto a R$ 40 no fornecedor, vendido a R$ 89,90, deixa margem para taxas e lucro — mas faça a conta produto por produto.
4. **Prazos:** no dropshipping o prazo costuma ser de 7 a 20 dias úteis. Deixe isso claro na loja para não gerar reclamação.
5. **Divulgação:** a loja sozinha não traz clientes. Divulgue no Instagram, TikTok e WhatsApp, com fotos e vídeos reais dos produtos.

## A verdade sobre dropshipping

Dropshipping **não é dinheiro automático**. Você não precisa de estoque, mas precisa de fornecedor confiável, preço certo, atendimento ao cliente (trocas, atrasos e dúvidas chegam para você) e divulgação constante. Comece com poucos produtos, teste o fornecedor e só escale o que vende.

## Estrutura do projeto

```
index.html   Estrutura da loja
style.css    Visual (tema escuro com dourado)
script.js    Catálogo (20 produtos), filtros, busca e carrinho
README.md    Este arquivo
LICENSE      Licença MIT
```

## Licença

Este projeto está sob a licença MIT — veja o arquivo [LICENSE](LICENSE).
