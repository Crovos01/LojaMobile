import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import { Provider } from 'react-redux';
import { store } from './store/store';

import {
  TouchableOpacity,
  Text,
} from 'react-native';

import Login from './screens/Login';
import Masculino from './screens/Masculino';
import Feminino from './screens/Feminino';
import ProdutoDetalhes from './screens/ProdutoDetalhes';
import Carrinho from './screens/Carrinho';

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Masculino"
        component={Masculino}
      />

      <Tab.Screen
        name="Feminino"
        component={Feminino}
      />

      <Tab.Screen
        name="Carrinho"
        component={Carrinho}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">

          <Stack.Screen
            name="Login"
            component={Login}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Home"
            component={Tabs}
            options={({ navigation }) => ({
              title: 'Loja Mobile',

              headerRight: () => (
                <TouchableOpacity
                  onPress={() =>
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Login' }],
                    })
                  }
                  style={{ marginRight: 15 }}
                >
                  <Text style={{ fontWeight: 'bold' }}>
                    Sair
                  </Text>
                </TouchableOpacity>
              ),
            })}
          />

          <Stack.Screen
            name="ProdutoDetalhes"
            component={ProdutoDetalhes}
            options={{ title: 'Detalhes do produto' }}
          />

        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}