import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useFocusEffect } from '@react-navigation/native';
import { salvarTempo } from '../armazenamento';

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0);
  const [rodando, setRodando] = useState(false);
  const [categoria, setCategoria] = useState('Geral');


  useFocusEffect(
    useCallback(() => {
      const carregarCat = async () => {
        const cat = await AsyncStorage.getItem('categoriaAtual');
        setCategoria(cat || 'Geral');
      };
      carregarCat();
    }, [])
  );

  useEffect(() => {
    let intervalo = null;
    if (rodando) intervalo = setInterval(() => setSegundos((p) => p + 1), 1000);
    else if (!rodando && segundos !== 0) clearInterval(intervalo);
    return () => clearInterval(intervalo);
  }, [rodando, segundos]);

  const finalizarSessao = async () => {
    setRodando(false);
    const minutos = Math.floor(segundos / 60) || 1;
    await salvarTempo(minutos, categoria);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Sessão salva', `+${minutos} min em "${categoria}"`);
    setSegundos(0);
  };

  const formatar = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.categoria}>Categoria atual: {categoria}</Text>
      <Text style={estilos.tempo}>{formatar(segundos)}</Text>
      <View style={estilos.botoes}>
        <TouchableOpacity style={estilos.botao} onPress={() => setRodando(!rodando)}>
          <Text style={estilos.textoBotao}>{rodando ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.botao} onPress={() => setSegundos(0)}>
          <Text style={estilos.textoBotao}>Resetar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.botao} onPress={finalizarSessao}>
          <Text style={estilos.textoBotao}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', alignItems: 'center', justifyContent: 'center' },
  tempo: { color: '#4CAF50', fontSize: 60, fontWeight: 'bold' },
  botoes: { flexDirection: 'row', marginTop: 30 },
  botao: { backgroundColor: '#4CAF50', marginHorizontal: 10, padding: 15, borderRadius: 10 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
  categoria: { color: '#ccc', fontSize: 18, marginBottom: 20 },
});
