# Gerenciador de Estudos

Aplicativo mobile (React Native + Expo) para organizar estudos por **categorias**, **cronometrar** sessões e visualizar **estatísticas** por dia da semana, com **persistência local** (AsyncStorage) e **feedback háptico** (Haptics).

---

## Visão Geral ✅
- 5 telas: **Início**, **Categorias**, **Cronômetro**, **Estatísticas**, **Configurações**
- Imagens exibidas no app
- Armazenamento local com `@react-native-async-storage/async-storage`
- Atuador do dispositivo com `expo-haptics`
- Navegação por abas (Bottom Tabs – React Navigation)

---

## Tecnologias 🛠️
- **Expo / React Native**
- **React Navigation**: `@react-navigation/native`, `@react-navigation/bottom-tabs`
- **Persistência**: `@react-native-async-storage/async-storage`
- **Haptics**: `expo-haptics`
- **Gráficos**: `react-native-chart-kit` + `react-native-svg`
- Suporte: `react-native-screens`, `react-native-safe-area-context`, `@expo/vector-icons`, `@react-native-picker/picker`, `react-native-paper`

---

## Funcionalidades
- **Categorias**: criar/selecionar categoria ativa (dados persistidos)
- **Cronômetro**: iniciar/pausar/resetar/finalizar; salva minutos na categoria ativa com Haptics
- **Estatísticas**: gráfico por dia da semana e totais por categoria
- **Início**: boas-vindas e tempo total estudado
- **Configurações**: nome do usuário e opção de zerar dados

---

## Demonstração ▶️
![Demonstração do App](./demo.gif)

---

## Instalação e Execução 🚀
**Pré-requisitos:** Node.js LTS e Expo Go (ou emulador Android/iOS)

```bash
# instalar dependências
npm install

# iniciar o projeto
npx expo start
Escaneie o QR no Expo Go ou execute no emulador.

(Opcional – Android) Gravar um vídeo para gerar o GIF:

adb shell screenrecord /sdcard/demo.mp4
adb pull /sdcard/demo.mp4 .

projeto-final-dev/
  App.js
  armazenamento.js
  telas/
    Inicio.js
    Categoria.js
    Cronometro.js
    Estatisticas.js
    Configuracoes.js
  assets/
  demo.gif
  README.md
  package.json

Navegação & Fluxo entre Telas

App.js: configura o NavigationContainer e o createBottomTabNavigator.

Início → Categorias: usuário confirma/seleciona a categoria ativa.

Cronômetro: registra sessão (start/pause/reset/final) e salva o tempo na categoria ativa (Haptics no start/final).

Estatísticas: consolida dados do AsyncStorage (total e por dia da semana).

Configurações: define nome do usuário e pode limpar dados.

Modelo de Dados (AsyncStorage) 📦

Chaves usadas (principais):

temposCategorias → objeto com categorias e totais/por dia

categoriaAtual → string com a categoria ativa

nomeUsuario → string com o nome exibido em Início

Guia Rápido das Telas

Início: mostra imagem, saudação pelo nomeUsuario e tempo total somado.

Categorias: cria e seleciona a categoriaAtual (persistência imediata).

Cronômetro: controla sessão; ao finalizar, acrescenta minutos na categoria ativa e nos dias da semana.

Estatísticas: usa react-native-chart-kit para exibir valores por dia e totais.

Configurações: edição do nome e opção de limpar dados do armazenamento.

Acessibilidade (baseline)

Tamanhos de toque adequados em botões

Texto com contraste legível

Ícones com rótulos/textos de apoio

Feedback tátil (Haptics) em ações-chave

Troubleshooting 🔧

Tela branca / Metro travado: pare o processo, limpe cache (expo start -c) e rode novamente.

Dados não aparecem: verifique se a categoriaAtual está definida em Categorias.

GIF não carrega no README: confirme o caminho (./demo.gif) e a extensão correta.

Erro de dependência: rode npm install outra vez; se precisar, apague node_modules e reinstale.

Próximos Passos 💡

Histórico detalhado de sessões e filtros por período

Metas semanais e lembretes

Exportação de dados (CSV/JSON)

Tema claro/escuro e micro melhorias de UX
