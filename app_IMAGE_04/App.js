import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#f2f2f2',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20
      }}
    >

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/744/744465.png' }}
        style={{
          width: 200,
          height: 200,
          marginBottom: 30,
          resizeMode: 'contain'
        }}
      />

      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 15,
          color: '#333'
        }}
      >
        Bem-vindo ao ECU Control
      </Text>

      <Text
        style={{
          fontSize: 16,
          textAlign: 'center',
          color: '#666',
          marginBottom: 40
        }}
      >
        O ECU Control é um aplicativo desenvolvido para monitorar e auxiliar no controle da injeção eletrônica do veículo. Com ele é possível acompanhar dados do motor, sensores e desempenho em tempo real, facilitando diagnósticos e ajustes no sistema automotivo.
      </Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '80%'
        }}
      >

        <View
          style={{
            borderWidth: 1,
            borderColor: '#2f6fe4',
            paddingVertical: 10,
            paddingHorizontal: 25,
            borderRadius: 25
          }}
        >
          <Text style={{ color: '#2f6fe4', fontSize: 16 }}>
            Pular
          </Text>
        </View>

        <View
          style={{
            backgroundColor: '#2f6fe4',
            paddingVertical: 10,
            paddingHorizontal: 25,
            borderRadius: 25
          }}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>
            Próximo
          </Text>
        </View>

      </View>

    </View>
  );
}

export default App;