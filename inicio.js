import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { lerNomeUsuario, lerTempo } from '../armazenamento';

export default function Inicio() {
  const [nome, setNome] = useState('');
  const [total, setTotal] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const carregar = async () => {
        const nomeSalvo = await lerNomeUsuario();
        const tempoTotal = await lerTempo();
        setNome(nomeSalvo);
        setTotal(tempoTotal);
      };
      carregar();
    }, [])
  );

  return (
    <View style={estilos.container}>
      <Image source={require('../assets/estudo.png')} style={estilos.imagem} />
      <Text style={estilos.titulo}>Gerenciador de Estudos</Text>
      {nome ? <Text style={estilos.texto}>Olá, {nome}! 👋</Text> : <Text style={estilos.texto}>Bem-vindo!</Text>}
      <Text style={estilos.subtitulo}>Tempo total estudado: {total} minutos</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', alignItems: 'center', justifyContent: 'center', padding: 20 },
  imagem: { width: 200, height: 200, marginBottom: 30 },
  titulo: { color: '#4CAF50', fontSize: 26, fontWeight: 'bold' },
  texto: { color: '#ddd', marginTop: 10, fontSize: 18 },
  subtitulo: { color: '#aaa', marginTop: 10, fontSize: 16 },
});
