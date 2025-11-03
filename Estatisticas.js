import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { BarChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native';
import { lerCategorias, lerDadosCategoria } from '../armazenamento';

export default function Estatisticas() {
  const [categoria, setCategoria] = useState('Geral');
  const [categorias, setCategorias] = useState(['Geral']);
  const [dados, setDados] = useState({ total: 0, dias: {} });
  const [modoDemo, setModoDemo] = useState(false);

  
  useFocusEffect(
    useCallback(() => {
      const carregar = async () => {
        const lista = await lerCategorias();
        setCategorias(lista);

        const info = await lerDadosCategoria(categoria);
        if (!info.total || Object.values(info.dias).every((v) => v === 0)) {
          setModoDemo(true);
        } else {
          setModoDemo(false);
          setDados(info);
        }
      };
      carregar();
    }, [categoria])
  );

  const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  
  const valores = modoDemo
    ? [20, 35, 50, 40, 60, 25, 45]
    : labels.map((dia) => dados.dias?.[dia] || 0);

  const total = modoDemo
    ? valores.reduce((a, b) => a + b, 0)
    : dados.total;

  const media = (valores.reduce((a, b) => a + b, 0) / valores.length).toFixed(1);
  const melhorDia = labels[valores.indexOf(Math.max(...valores))];

  
  const cores = valores.map((v) =>
    v === Math.max(...valores)
      ? () => '#4CAF50'
      : v < media
      ? () => '#FFC107'
      : () => '#8BC34A'
  );

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Estatísticas</Text>
      <Text style={estilos.subtitulo}>
        {modoDemo
          ? 'Exemplo demonstrativo (dados simulados)'
          : `Categoria: ${categoria}`}
      </Text>

      <View style={estilos.seletorContainer}>
        <Picker
          selectedValue={categoria}
          onValueChange={(itemValue) => setCategoria(itemValue)}
          style={estilos.picker}
          dropdownIconColor="#4CAF50"
        >
          {categorias.map((c) => (
            <Picker.Item key={c} label={c} value={c} />
          ))}
        </Picker>
      </View>

      <BarChart
        data={{
          labels,
          datasets: [{ data: valores, colors: cores }],
        }}
        width={Dimensions.get('window').width - 40}
        height={240}
        chartConfig={{
          backgroundGradientFrom: '#1c1c1c',
          backgroundGradientTo: '#1c1c1c',
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
          labelColor: () => '#ccc',
          decimalPlaces: 0,
          barPercentage: 0.7,
        }}
        fromZero
        withCustomBarColorFromData
        flatColor
        style={{ marginTop: 20, borderRadius: 10 }}
      />

      <View style={estilos.resumo}>
        <Text style={estilos.textoResumo}>📊 Total: {total} minutos</Text>
        <Text style={estilos.textoResumo}>📅 Média diária: {media} min</Text>
        <Text style={estilos.textoResumo}>🏆 Melhor dia: {melhorDia}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    color: '#4CAF50',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 30,
  },
  subtitulo: {
    color: '#ddd',
    marginVertical: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  seletorContainer: {
    backgroundColor: '#333',
    borderRadius: 8,
    width: '80%',
    marginVertical: 10,
  },
  picker: {
    color: '#fff',
    width: '100%',
  },
  resumo: {
    marginTop: 25,
    alignItems: 'center',
  },
  textoResumo: {
    color: '#ccc',
    fontSize: 16,
    marginVertical: 3,
  },
});
