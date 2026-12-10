# fin-app-mobile — Protótipo Itaú (Expo)

Protótipo **visual** de app mobile iOS que simula o app do Itaú, feito com React Native + Expo e React Navigation (stack).
Usado em sessões de demonstração do [Devin](https://devin.ai). **Não há backend, integração real ou dados sensíveis** — tudo é mockado localmente.

## Telas

| Tela | O que funciona |
| --- | --- |
| Login | Senha local fixa **`123456`** → botão "Acessar" leva à home |
| Home | Ícone de olho revela saldo/limite fictícios; atalhos **Detran** e **iFood** abrem suas respectivas telas. Demais itens são estáticos |
| Feedback (card na home) | 5 emojis, comentário opcional (0/140), "Enviar avaliação" habilita ao escolher nota e mostra confirmação |
| Detran | Lista mockada de veículos; lixeira remove o item localmente; botões mostram um aviso de protótipo |
| iFood | Lista mockada de restaurantes (nome, categoria, tempo, avaliação e taxa); tocar em um restaurante ou nos botões exibe aviso de protótipo |

## Como rodar

Pré-requisitos: Node.js 22.13+ (ou 24.3+, exigido pelo Expo SDK 58) e o app **Expo Go** instalado no iPhone (App Store).

```bash
npm install
npx expo start
```

1. Com o iPhone na mesma rede Wi-Fi do computador, abra a **Câmera** do iPhone e escaneie o QR code exibido no terminal (ou abra o Expo Go e use a lista de projetos recentes).
2. O app abre no Expo Go. Na tela de login, digite a senha `123456` e toque em **Acessar**.

Se o iPhone não estiver na mesma rede, use `npx expo start --tunnel` (pode exigir login numa conta Expo gratuita: `npx expo login`).
Para visualizar no navegador: `npx expo start --web`.

## Estrutura

```
App.js              # NavigationContainer + stack (Login → Home → Detran / IFood)
src/screens/        # LoginScreen, HomeScreen, DetranScreen, IFoodScreen
src/components/     # Header, cards, carrossel, feedback, tab bar, logos recriados, toast
src/mocks/          # Usuário, conta, atalhos, veículos, restaurantes (iFood) e opções de avaliação
src/theme/colors.js # Paleta (laranja #EC7000, azuis #0018A8 / #1060EB)
```

Os logos do Itaú, da Fiat e do iFood são recriados com texto/estilo aproximado (sem arquivos de marca).
