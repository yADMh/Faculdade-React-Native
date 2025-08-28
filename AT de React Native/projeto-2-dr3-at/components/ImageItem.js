import { View, Text, Image, TouchableOpacity } from 'react-native';

const ImageItem = ({ image, onPress }) => {
  if (!image || !image.data || !image.data[0] || !image.links || !image.links[0]) {
    return null; 
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 10, flexDirection: 'row' }}>
        <Image
          source={{ uri: image.links[0].href }}
          style={{ width: 100, height: 100, marginRight: 10 }}
        />
        <Text style={{ flex: 1 }}>{image.data[0].title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ImageItem;
