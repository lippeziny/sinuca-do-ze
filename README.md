# Sinuca do Zé 🎱

Jogo de sinuca 3D para Android com clima de bar brasileiro. Física real de bolas, 3 tacos, três câmeras, mira assistida em 3 níveis, CPU em 3 dificuldades, treino, 8-ball, pontos corridos e multiplayer LAN offline (dois celulares na mesma rede Wi-Fi, sem internet).

## Jogar

Baixe o APK da última execução em **Actions → Android APK → artifact `sinuca-do-ze-apk`** ou de uma release com tag `v*`.

- Android 7.0+ (API 24), tela em paisagem.
- Toque direto na mesa para mirar.
- Botões `◀` `▶` fazem ajuste fino da mira.
- Barra vertical define a força; `TACAR` executa a tacada.
- Painel redondo da branca define efeito (inglês).
- `Câmera` alterna Mesa / Topo / Jogador; `Mira` alterna Normal / Reduzida / Difícil.
- Bola na mão: arraste a branca ou toque no pano; `PRONTO` confirma.
- `☰` abre pausa, configurações, ajuda e escolha de taco.

## Multiplayer LAN

Um celular cria a sala (porta TCP 40777) e mostra o IP. O outro digita o IP e entra. Ambos precisam estar no mesmo Wi-Fi ou hotspot. O anfitrião simula e sincroniza o estado; o convidado replica a física localmente.

## Modos

| Modo | Descrição |
|---|---|
| Prática | Mesa livre, sem regras, para treinar mira e efeito. |
| Vs CPU | 8-ball ou pontos contra a CPU (fácil / médio / difícil). |
| 2 jogadores | 8-ball ou pontos no mesmo aparelho. |
| LAN | 8-ball ou pontos contra outro celular. |

## Tacos

| Taco | Força | Efeito (spin) |
|---|---|---|
| Casa | 6.3 | 0.85 |
| Jatobá | 7.1 | 1.00 |
| Efeito | 5.9 | 1.25 |

## Arquitetura

- `app/src/main/assets/www/js/physics.js` — física de sinuca (atrito de rolamento/deslizamento, efeito, colisões, tabelas, caçapas), passo fixo de 1/480 s.
- `rules.js` — regras de 8-ball, pontos, prática, falta, bola na mão, snapshot de estado.
- `cpu.js` — planejamento de tacada e posicionamento da CPU.
- `room.js` / `scene.js` — cenário do bar, mesa, bolas, taco, mira, câmeras, partículas (Three.js r180).
- `audio.js` — sons e ambiente sintetizados com WebAudio.
- `ui.js` / `style.css` / `index.html` — HUD e telas em DOM.
- `game.js` — fluxo de partida, entrada de toque, loop de simulação, CPU, LAN e ajustes.
- `MainActivity.java` — WebView fullscreen servindo `assets/www` em `https://app.local`.
- `LanBridge.java` — servidor/cliente TCP line-JSON exposto ao JS como `AndroidLan`.
- `test/run.mjs` — testes headless de física, regras e CPU.

## Build local

Requer JDK 17 e Android SDK (API 34):

```bash
node test/run.mjs
./gradlew assembleRelease
# APK em app/build/outputs/apk/release/app-release.apk
```

O CI gera um `app/debug.keystore` (ou restaura do cache) para assinar o release. Sem Android SDK configurado, use `ANDROID_HOME` ou `local.properties`.

## CI

`.github/workflows/android.yml` roda a cada push em `main` e em tags `v*`:

1. `node --check` nos módulos e `node test/run.mjs` (51 testes).
2. Gera/restaura keystore de assinatura.
3. `./gradlew --no-daemon assembleRelease`.
4. Publica o artifact `sinuca-do-ze-apk`; em tags `v*`, anexa o APK a uma GitHub Release.

## Ajustes

Salvos em `localStorage` (`sinuca-do-ze.settings`): nome, câmera, nível de mira, taco, dificuldade da CPU, som e vibração.
