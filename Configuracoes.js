import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { salvarNomeUsuario, lerNomeUsuario, zerarDados } from '../armazenamento';

export default function Configuracoes() {
  const [nome, setNome] = useState('');

  useEffect(() => {
    const carregarNome = async () => {
      const nomeSalvo = await lerNomeUsuario();
      setNome(nomeSalvo);
    };
    carregarNome();
  }, []);

  const salvar = async () => {
    await salvarNomeUsuario(nome);
    Alert.alert('Sucesso!', 'Nome salvo localmente.');
  };

  const resetar = async () => {
    await zerarDados();
    Alert.alert('Pronto!', 'Todos os dados foram apagados.');
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Configurações</Text>
      <Text style={estilos.subtitulo}>Seu nome:</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu nome"
        placeholderTextColor="#777"
        value={nome}
        onChangeText={setNome}
      />
      <TouchableOpacity style={estilos.botao} onPress={salvar}>
        <Text style={estilos.textoBotao}>Salvar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[estilos.botao, { backgroundColor: '#f44336' }]} onPress={resetar}>
        <Text style={estilos.textoBotao}>Zerar Dados</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', alignItems: 'center', justifyContent: 'center' },
  titulo: { color: '#4CAF50', fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  subtitulo: { color: '#ccc' },
  input: {
    width: '80%',
    backgroundColor: '#333',
    color: '#fff',
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
  },
  botao: {
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    width: '60%',
    alignItems: 'center',
  },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
