import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./src/screens/Home/index";
import Produtos from "./src/screens/Produtos";
import Contatos from "./src/screens/Contatos";

export type RootStackParamList = {
  Home: undefined,
  Produtos: undefined,
  Contatos: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: 'Página Inicial'
          }}
        />
        <Stack.Screen
          name="Produtos"
          component={Produtos}
        />
        <Stack.Screen
          name="Contatos"
          component={Contatos}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
