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
```bash
npm install
