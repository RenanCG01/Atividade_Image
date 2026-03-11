import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>

      <View style={{
        backgroundColor: '#3b3b98',
        height: 70,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Text style={{ color: 'white', fontSize: 26, fontWeight: 'bold' }}>
          PhotoNow
        </Text>
        <Text style={{ color: 'white', fontSize: 14 }}>
          para fotógrafos
        </Text>
      </View>

      <View style={{
        backgroundColor: '#6c6cd4',
        height: 35
      }}/>

      <View style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 25
      }}>

        <View style={{
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: '#3b3b98',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 40
        }}>

          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/685/685655.png' }}
            style={{
              width: 90,
              height: 90,
              tintColor: 'white'
            }}
          />

        </View>

        <Text style={{
          fontSize: 26,
          textAlign: 'center',
          fontWeight: 'bold',
          marginBottom: 20
        }}>
          Seja um fotógrafo independente
        </Text>

        <Text style={{
          fontSize: 20,
          textAlign: 'center',
          lineHeight: 30
        }}>
          Trabalhe menos para estúdios e ganhe mais com seus próprios
          clientes. Ofereça ensaios, eventos e sessões fotográficas
          diretamente pelo aplicativo.
        </Text>

      </View>

      <View style={{
        backgroundColor: '#3b3b98',
        height: 60
      }}/>

    </View>
  );
}

export default App;