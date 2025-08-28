
import { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';

const ImageDetail = ({ route }) => {
  const { image } = route.params; 
  const { width, height } = useWindowDimensions();
  const [eRetrato, setarSeERetrato] = useState(height > width); 

  useEffect(() => {
    setarSeERetrato(height > width);
  }, [width, height]);

  if (!image || !image.data || !image.data[0] || !image.links || !image.links[0]) {
    return (
      <View style={styles.container}>
        <Text>Imagem não encontrada</Text>
      </View>
    );
  }

  const imageUrl = image.links[0].href;
  const titulodaImagem = image.data[0].title || 'Sem título';
  const descricaodaImagem = image.data[0].description || 'Sem descrição disponível';
  const criadordaImagem = image.data[0].photographer || 'Autor desconhecido';

  
  const isTelaLarga = width > 600; 

  return (
    <ScrollView contentContainerStyle={styles.scrooldoContainer}>
      <View style={isTelaLarga ? styles.containerdaImagemTelaLarga : styles.containerdaImagem}>
        <Image source={{ uri: imageUrl }} style={isTelaLarga ? styles.imagemTelaLarga : (eRetrato ? styles.imagemRetrato : styles.imagemPaisagem)} />
        <View style={isTelaLarga ? styles.infoTelaLarga : (eRetrato ? styles.infoRetrato : styles.infoPaisagem)}>
          <Text style={styles.titulodaImagem}>{titulodaImagem}</Text>
          <Text style={styles.criadordaImagem}>Autor: {criadordaImagem}</Text>
        </View>
      </View>
      <Text style={styles.descricaodaImagem}>{descricaodaImagem}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrooldoContainer: {
    flexGrow: 1, 
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingBottom: 20, 
  },
  containerdaImagem: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  containerdaImagemTelaLarga: {
    width: '100%',
    flexDirection: 'row',  
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  imagemRetrato: {
    marginTop: 20,
    width: '90%',
    height: 300,
    borderRadius: 10,
  },
  imagemPaisagem: {
    width: 200,
    height: 150,
    borderRadius: 10,
  },
  imagemTelaLarga: {
    width: 250,
    height: 200,
    borderRadius: 10,
  },
  infoRetrato: {
    marginTop: 20,
    alignItems: 'center',
  },
  infoPaisagem: {
    marginTop: 20,
    alignItems: 'flex-start',
    marginLeft: 20,
  },
  infoTelaLarga: {
    marginTop: 20,
    justifyContent: 'center',
    marginLeft: 20,
    marginRight: 20,
  },
  titulodaImagem: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    flexShrink: 1, 
  },
  criadordaImagem: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  descricaodaImagem: {
    fontSize: 16,
    textAlign: 'justify',
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 40, 
  },
});

export default ImageDetail;
