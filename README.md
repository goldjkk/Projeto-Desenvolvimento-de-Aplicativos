# Gerenciador de Estudos

Aplicativo mobile (React Native + Expo) para organizar estudos por **categorias**, **cronometrar** sessões e visualizar **estatísticas** por dia da semana, com **persistência local** (AsyncStorage) e **feedback háptico** (Haptics).

## 🧭 Visão Geral
- 5 telas: **Início**, **Categorias**, **Cronômetro**, **Estatísticas**, **Configurações**
- Imagens exibidas no app
- Armazenamento local com `@react-native-async-storage/async-storage`
- Atuador do dispositivo com `expo-haptics`
- Navegação por abas (Bottom Tabs – React Navigation)

## 🛠️ Tecnologias
- **Expo / React Native**
- **React Navigation:** `@react-navigation/native`, `@react-navigation/bottom-tabs`
- **Persistência:** `@react-native-async-storage/async-storage`
- **Haptics:** `expo-haptics`
- **Gráficos:** `react-native-chart-kit` + `react-native-svg`
- **Suporte:** `react-native-screens`, `react-native-safe-area-context`, `@expo/vector-icons`, `@react-native-picker/picker`, `react-native-paper`

## ⚙️ Funcionalidades
- **Categorias:** criar/selecionar categoria ativa (dados persistidos)
- **Cronômetro:** iniciar, pausar, resetar e finalizar; salva minutos na categoria ativa com Haptics
- **Estatísticas:** gráfico por dia da semana e totais por categoria
- **Início:** boas-vindas e tempo total estudado
- **Configurações:** nome do usuário e opção de zerar dados

## 🎥 Demonstração
(Coloque o arquivo `demo.gif` na raiz do repositório)  
![Demonstração do App](./demo.gif)

## 🚀 Instalação e Execução
**Pré-requisitos:** Node.js LTS e app Expo Go (ou emulador Android/iOS).  

1. Instalar dependências:
   npm install  

2. Iniciar o projeto:
   npx expo start  

3. Abrir no **Expo Go** (QR code) ou no emulador.  

## 📁 Estrutura do Projeto
- projeto-final-dev/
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

## 🔀 Navegação & Fluxo entre Telas
- **App.js** configura `NavigationContainer` e `createBottomTabNavigator`.  
- **Início → Categorias** define/seleciona a **categoria ativa**.  
- **Cronômetro:** registra a sessão (start/pause/reset/final) e persiste o tempo na categoria ativa (Haptics no start/final).  
- **Estatísticas:** consolida dados salvos (total e por dia da semana).  
- **Configurações:** define nome do usuário e permite limpar dados.

## 🧩 Modelo de Dados (AsyncStorage)
**Chaves principais:**  
- `temposCategorias` → objeto com categorias, total e minutos por dia da semana  
- `categoriaAtual` → string com a categoria ativa  
- `nomeUsuario` → string usada na saudação da tela Início  

**Exemplo (resumo):**  
{
  "temposCategorias": {
    "Geral": {
      "total": 180,
      "dias": { "Seg": 30, "Ter": 45, "Qua": 0, "Qui": 60, "Sex": 45, "Sáb": 0, "Dom": 0 }
    }
  },
  "categoriaAtual": "Matemática",
  "nomeUsuario": "Aluno(a)"
}

> Observação: o app cria a base padrão com a categoria **Geral** caso ainda não exista.

## 🧪 Guia Rápido das Telas 
- **Início:** imagem, saudação por `nomeUsuario` e tempo total somado.  
- **Categorias:** cria/seleciona `categoriaAtual` (salvo imediatamente).  
- **Cronômetro:** controla sessão; ao finalizar, acrescenta minutos na categoria ativa e no dia da semana.  
- **Estatísticas:** usa `react-native-chart-kit` para exibir valores por dia e totais.  
- **Configurações:** edição do nome e opção de limpar dados.

## 🔧 Troubleshooting
- **Tela branca / Metro travado:** `expo start -c` e iniciar novamente.  
- **Dados não aparecem:** verifique se a `categoriaAtual` está definida em **Categorias**.  
- **GIF não carrega no README:** confirme o caminho `./demo.gif` e a extensão correta.  
- **Erro de dependência:** rode `npm install`; se necessário, apague `node_modules` e reinstale.

## 📌 Conclusão
- O aplicativo cumpre os requisitos: múltiplas telas, navegação por abas, armazenamento local (AsyncStorage), uso de atuador (Haptics) e fluxo funcional para gerenciamento de estudos.

## 💡 Aprendizados
- Organização de rotas com React Navigation (Bottom Tabs).  
- Persistência local e modelo de dados com AsyncStorage.  
- Uso de atuadores do dispositivo (expo-haptics).  
- Exibição de métricas e gráficos no React Native.

## 🗺️ Próximos Passos
- Histórico detalhado de sessões e filtros por período.  
- Metas semanais e lembretes.  
- Exportação de dados (CSV/JSON).  
- Tema claro/escuro e pequenos ajustes de UX.

## 👤 Desenvolvedor
Matheus Concon de Oliveira
