# fin-app-mobile — Protótipo Itaú (Expo)

Protótipo **visual** de app mobile iOS que simula o app do Itaú, feito com React Native + Expo e React Navigation (stack).
Usado em sessões de demonstração do [Devin](https://devin.ai). A tela **Detran** consome uma API HTTP do Detran (configurável, com fallback mockado); o restante é mockado localmente.

## Telas

| Tela | O que funciona |
| --- | --- |
| Login | Senha local fixa **`123456`** → botão "Acessar" leva à home |
| Home | Ícone de olho revela saldo/limite fictícios; atalho **Detran** abre a tela de veículos. Demais itens são estáticos |
| Feedback (card na home) | 5 emojis, comentário opcional (0/140), "Enviar avaliação" habilita ao escolher nota e mostra confirmação |
| Detran | Lista os veículos da API (loading, erro com "Tentar novamente" e pull-to-refresh); lixeira desvincula na API (otimista, com rollback); "Adicionar novo veículo" abre formulário de placa + Renavam; "Continuar" abre os tributos |
| Tributos (Detran) | Consulta IPVA/licenciamento/multas de cada veículo, com valor, vencimento e status pago/pendente. Pagamento é etapa futura |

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

## Integração com o Detran

O cliente HTTP fica em `src/services/detranApi.js` (usa `fetch`, timeout via `AbortController`, header `Authorization: Bearer <token>` quando há token). O hook `src/hooks/useVehicles.js` gerencia `loading`/`error`/`data` da tela.

### Variáveis de ambiente

Crie um `.env.local` (ignorado pelo git) a partir de `.env.example`. O Expo injeta variáveis `EXPO_PUBLIC_*` no bundle — faça um reload completo do app após alterá-las.

| Variável | Default | Descrição |
| --- | --- | --- |
| `EXPO_PUBLIC_DETRAN_API_URL` | `https://www.detran.com` | URL base da API |
| `EXPO_PUBLIC_DETRAN_API_TOKEN` | vazio | Token enviado como `Authorization: Bearer <token>` |
| `EXPO_PUBLIC_DETRAN_USE_MOCK` | `false` | `true` usa `src/mocks/vehicles.js` (em memória, com latência simulada), sem chamadas HTTP |
| `EXPO_PUBLIC_DETRAN_TIMEOUT_MS` | `15000` | Timeout das requisições, em ms |

> Variáveis `EXPO_PUBLIC_*` ficam visíveis em texto puro no app compilado. Não use um token de longa duração/privilegiado aqui; em produção, obtenha o token após o login e defina-o em runtime com `setAuthToken(token)`.

Sem credenciais, rode com o mock: `EXPO_PUBLIC_DETRAN_USE_MOCK=true npx expo start`.

### Contrato esperado da API

| Função | Requisição | Resposta (2xx) |
| --- | --- | --- |
| `fetchVehicles(cpf)` | `GET /vehicles?owner=<cpf>` | `[Vehicle]` ou `{ "vehicles": [Vehicle] }` |
| `fetchVehicleTaxes(plate)` | `GET /vehicles/<plate>/taxes` | `[Tax]` ou `{ "taxes": [Tax] }` |
| `addVehicle(plate, renavam)` | `POST /vehicles` com `{ "plate", "renavam", "owner" }` | `Vehicle` ou `{ "vehicle": Vehicle }` |
| `removeVehicle(id)` | `DELETE /vehicles/<id>` | `204` (corpo ignorado) |

```jsonc
// Vehicle
{ "id": "1", "brand": "FIAT", "model": "FIAT ARGO DRIVE 1.0", "plate": "QPF2D66", "renavam": "12345678901" }
// Tax
{ "id": "ipva-2026", "type": "IPVA", "description": "IPVA 2026", "amount": 2210.5, "dueDate": "2026-03-20", "status": "pending" } // status: "paid" | "pending"
```

Erros: respostas não-2xx viram `DetranApiError` (`code: 'HTTP'`, `status`); se o corpo tiver `{ "message": "..." }`, essa mensagem é exibida ao usuário. Falhas de rede e timeout geram `code: 'NETWORK'` e `code: 'TIMEOUT'`.

## Estrutura

```
App.js              # NavigationContainer + stack (Login → Home → Detran → DetranTaxes)
src/screens/        # LoginScreen, HomeScreen, DetranScreen, DetranTaxesScreen
src/services/       # detranApi (cliente HTTP do Detran)
src/hooks/          # useVehicles
src/components/     # Header, cards, carrossel, feedback, tab bar, logos recriados, toast, modal de veículo
src/mocks/          # Usuário, conta, atalhos, veículos/tributos (fallback do Detran) e opções de avaliação
src/theme/colors.js # Paleta (laranja #EC7000, azuis #0018A8 / #1060EB)
```

Os logos do Itaú e da Fiat são recriados com texto/estilo aproximado (sem arquivos de marca).
