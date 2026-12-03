# Carrinho: leitor de código de barras

App para celular: aponte a câmera para o código de barras, o produto entra na conta e o total a pagar aparece na hora.
Pode ser usado sozinho (dados só no celular) ou em grupo de até **6 celulares** com o mesmo carrinho.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | O app inteiro |
| `config.js` | Ligação com o Firebase (carrinho compartilhado) |
| `firestore.rules` | Regras de segurança do banco (limite de 6 celulares) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Instalação no celular e uso sem internet |

## Ligar o carrinho compartilhado (uma vez só, ~10 minutos)

1. Entre em <https://console.firebase.google.com> com sua conta Google e toque em **Criar projeto** (pode desligar o Google Analytics).
2. No projeto, toque no ícone **Web `</>`** para registrar um app. Dê o nome "Carrinho" e **não** marque o Hosting.
   O Firebase mostra um bloco `const firebaseConfig = { ... }`. Copie só a parte entre chaves `{ ... }`.
3. Abra `config.js` e troque `window.FIREBASE_CONFIG = null;` por `window.FIREBASE_CONFIG = { ...o que você copiou... };`
4. Menu **Criação → Authentication → Começar → Método de login → Anônimo → Ativar → Salvar**.
5. Menu **Criação → Firestore Database → Criar banco de dados** (local `southamerica-east1`, São Paulo; modo produção).
6. Na aba **Regras** do Firestore, apague tudo, cole o conteúdo de `firestore.rules` e toque em **Publicar**.
7. Em **Authentication → Configurações → Domínios autorizados**, adicione o endereço onde o app ficar hospedado (ex.: `seunome.github.io`).

O plano gratuito do Firebase (Spark) aguenta com folga uma família fazendo compras.

## Usar em grupo

- No primeiro celular: **Ajustes → Seu nome → Criar grupo**. Os produtos já cadastrados vão junto.
- Toque em **Convidar pelo WhatsApp** e mande o link. Quem abrir digita o nome e toca em **Entrar**.
- Todos veem os mesmos itens e o mesmo total; cada item mostra quem leu.
- Quem criou o grupo pode remover um celular (✕) para liberar vaga. Qualquer um pode **Sair do grupo**.
- Sem sinal no mercado? O app continua somando e envia quando a internet voltar (o selo no topo fica amarelo enquanto há algo para enviar).
- Ao pagar, o carrinho é zerado para todos e a compra entra no histórico do grupo.

## Hospedar (necessário para câmera e instalação)

A câmera só funciona em endereço `https`. Qualquer hospedagem estática serve: GitHub Pages, Netlify, Firebase Hosting.
Depois de hospedar, no celular:

- **Android (Chrome):** menu ⋮ → **Instalar app**
- **iPhone (Safari):** **Compartilhar** → **Adicionar à Tela de Início**
