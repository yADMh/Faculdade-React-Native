import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import GalleryScreen from './screens/GalleryScreen';
import ImageDetailScreen from './screens/ImageDetailScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Galeria da NASA">
        <Stack.Screen name="Galeria da NASA" component={GalleryScreen} />
        <Stack.Screen name="Galeria da NASA - Detalhes" component={ImageDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
