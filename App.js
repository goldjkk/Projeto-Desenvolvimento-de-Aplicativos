import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Inicio from './telas/Inicio';
import Categoria from './telas/Categoria';
import Cronometro from './telas/Cronometro';
import Estatisticas from './telas/Estatisticas';
import Configuracoes from './telas/Configuracoes';

const Abas = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Abas.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#aaa',
          tabBarStyle: { backgroundColor: '#111' },
          tabBarIcon: ({ color, size }) => {
            let icone;
            if (route.name === 'Início') icone = 'home';
            else if (route.name === 'Categorias') icone = 'book';
            else if (route.name === 'Cronômetro') icone = 'timer';
            else if (route.name === 'Estatísticas') icone = 'bar-chart';
            else if (route.name === 'Configurações') icone = 'settings';
            return <Ionicons name={icone} size={size} color={color} />;
          },
        })}
      >
        <Abas.Screen name="Início" component={Inicio} />
        <Abas.Screen name="Categorias" component={Categoria} />
        <Abas.Screen name="Cronômetro" component={Cronometro} />
        <Abas.Screen name="Estatísticas" component={Estatisticas} />
        <Abas.Screen name="Configurações" component={Configuracoes} />
      </Abas.Navigator>
    </NavigationContainer>
  );
}
