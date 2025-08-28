import React, { useState } from 'react';
import { FlatList, View, Text, ActivityIndicator, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 
import usarNasaImagens from '../api/nasaApi';
import * as Progress from 'react-native-progress';

const GalleryScreen = ({ navigation }) => {
  const [astroSelecionado, setarAstro] = useState('earth');
  const { images, carregamento, progresso } = usarNasaImagens(astroSelecionado); 

  const lideComAstro = (astro) => {
    setarAstro(astro);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pickerContainer}>
        <Text style={styles.pickerLabel}>Escolha um Astro</Text>
        <Picker
          selectedValue={astroSelecionado}
          onValueChange={(itemValue) => lideComAstro(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Terra" value="earth" />
          <Picker.Item label="Lua" value="moon" />
          <Picker.Item label="Marte" value="mars" />
          <Picker.Item label="Júpiter" value="jupiter" />
        </Picker>
      </View>

      <Text style={styles.tituloGaleria}>Imagens de {astroSelecionado.charAt(0).toUpperCase() + astroSelecionado.slice(1)}</Text>

      {carregamento ? (
        <View style={styles.progressContainer}>
          <Progress.Bar progress={progresso} width={300} />
        </View>
      ) : (
        <FlatList
          data={images}
          keyExtractor={(item) => item.data[0]?.nasa_id || item.data[0]?.title}
          renderItem={({ item }) => {
            if (!item || !item.data || !item.data[0] || !item.links || !item.links[0]) {
              return null;
            }

            return (
              <TouchableOpacity 
                style={styles.imagemdoCard} 
                onPress={() => navigation.navigate('Galeria da NASA - Detalhes', { image: item })}
              >
                <Image
                  source={{ uri: item.links[0].href }}
                  style={styles.imagem}
                />
                <Text style={styles.titulodaImagem}>{item.data[0].title}</Text>
              </TouchableOpacity>
            );
          }}
          numColumns={2} 
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pickerContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  pickerLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  picker: {
    height: 50,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
  },
  tituloGaleria: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    marginBottom: 10,
  },
  imagemdoCard: {
    flex: 1,
    margin: 5,
    borderRadius: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 3, 
  },
  imagem: {
    width: '100%',
    height: 200,
  },
  titulodaImagem: {
    padding: 5,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  progressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});

export default GalleryScreen;
