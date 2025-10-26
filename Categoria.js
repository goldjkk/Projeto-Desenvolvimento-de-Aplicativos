import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lerCategorias } from '../armazenamento';

export default function Categoria() {
  const [categorias, setCategorias] = useState([]);
  const [nova, setNova] = useState('');
  const [selecionada, setSelecionada] = useState('');

  useEffect(() => {
    const carregar = async () => {
      const lista = await lerCategorias();
      setCategorias(lista);
      const atual = await AsyncStorage.getItem('categoriaAtual');
      setSelecionada(atual || 'Geral');
    };
    carregar();
  }, []);

  // Adiciona categoria no objeto principal e já a seleciona como atual
  const adicionar = async () => {
    const nome = nova.trim();
    if (!nome) {
      Alert.alert('Aviso', 'Digite um nome para a categoria.');
      return;
    }

    const armazenado = await AsyncStorage.getItem('temposCategorias');
    const dados = armazenado ? JSON.parse(armazenado) : {};

    if (dados[nome]) {
      Alert.alert('Aviso', 'Essa categoria já existe!');
      setNova('');
      return;
    }

    dados[nome] = {
      total: 0,
      dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 },
    };

    await AsyncStorage.setItem('temposCategorias', JSON.stringify(dados));

    const listaAtualizada = Object.keys(dados);
    setCategorias(listaAtualizada);
    setNova('');

    // Seleciona automaticamente a nova categoria
    setSelecionada(nome);
    await AsyncStorage.setItem('categoriaAtual', nome);

    Alert.alert('Sucesso', `Categoria "${nome}" criada e selecionada!`);
  };

  const selecionar = async (cat) => {
    setSelecionada(cat);
    await AsyncStorage.setItem('categoriaAtual', cat);
    Alert.alert('Categoria ativa', `Agora estudando: ${cat}`);
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Categorias de Estudo</Text>

      <FlatList
        data={categorias}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[estilos.item, selecionada === item && estilos.selecionada]}
            onPress={() => selecionar(item)}
          >
            <Text style={[estilos.textoItem, selecionada === item && { color: '#fff' }]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View style={estilos.linha}>
        <TextInput
          style={estilos.input}
          placeholder="Nova categoria"
          placeholderTextColor="#777"
          value={nova}
          onChangeText={setNova}
        />
        <TouchableOpacity style={estilos.botaoAdd} onPress={adicionar}>
          <Text style={estilos.textoAdd}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', padding: 20 },
  titulo: { color: '#4CAF50', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  item: { backgroundColor: '#333', padding: 15, borderRadius: 8, marginVertical: 6 },
  selecionada: { backgroundColor: '#4CAF50' },
  textoItem: { color: '#ccc', fontSize: 18, textAlign: 'center' },
  linha: { flexDirection: 'row', marginTop: 20 },
  input: { flex: 1, backgroundColor: '#333', color: '#fff', paddingHorizontal: 10, borderRadius: 8 },
  botaoAdd: { backgroundColor: '#4CAF50', width: 45, alignItems: 'center', justifyContent: 'center', marginLeft: 10, borderRadius: 8 },
  textoAdd: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
});
