# G/inga (Ginga)

App de treino, dieta e bem-estar da família **G./LAB** (antes chamado ShapeUp). Marca: verde `#3ccb7f` só nos acentos, fundo preto/grafite, fonte Jost (em `fonts/`), ícones em `icons/`.

App pessoal de saúde (água, e em breve treinos, dieta, suplementação e hábitos).

- App instalável (PWA) em HTML/CSS/JS puro, publicado pelo GitHub Pages.
- **Sem servidor e sem banco central.** Duas formas de entrar:
  - **Google**: os dados ficam numa planilha "Ginga - dados" (quem já usava continua na antiga "Shape - dados") no Google Drive da pessoa. Permissão pedida: só `drive.file` (o app só enxerga os arquivos que ele mesmo criou; o e-mail vem do próprio Drive, sem pedir `openid`/`email`).
  - **Sem conta**: nome + PIN, dados só no navegador do aparelho (`localStorage`, chave `shape-local-<id>`), com backup/restauração em `.json`.
- Primeiro acesso: tela de boas-vindas (liga/desliga Treino, Hidratação, Dieta, Suplementação e preenche o perfil). As escolhas ficam na aba `Preferencias` (chave/valor).
- Resumo da semana por e-mail (`mailto:`) ou WhatsApp (`wa.me`): a pessoa só toca em enviar.
- Páginas `privacidade.html` e `termos.html` (para a tela de consentimento do Google).
- Funciona sem internet: salva no aparelho e sincroniza com a planilha quando houver conexão.
- Estrutura da planilha: abas `Agua`, `Metas`, `Perfil`, `Treinos` e os cadastros (`Cad Treinos`, `Cad Exercicios`, `Cad Alimentos`, `Cad Suplementos`), definidas em `TABELAS` no `app.js`, e `Resumo Agua` (fórmula para painéis).
- Backup: no modo Google, baixa/compartilha uma cópia .csv; no modo sem conta, um .json que pode ser restaurado. (O envio pelo Gmail foi retirado para não pedir a permissão `gmail.send`.)
- `config.js` sem `googleClientId` = só a opção sem conta.
