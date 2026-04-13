import "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import HomeScreen from "./src/screens/HomeScreen.js";
import PerfilScreen from "./src/screens/PerfilScreen.js";
import DisciplinasScreen from "./src/screens/DisciplinasScreen.js";
import TarefasScreen from "./src/screens/TarefasScreen.js";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1e40af',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerActiveTintColor: '#1e40af',
          drawerActiveBackgroundColor: '#dbeafe',
          drawerInactiveTintColor: '#1e40af',
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: '500',
          },
          drawerStyle: {
            backgroundColor: '#f8fafc',
            width: 260,
          },
        }}
        >
          <Drawer.Screen name="Home" component={HomeScreen} />
          <Drawer.Screen name="Perfil" component={PerfilScreen} />
          <Drawer.Screen name="Disciplinas" component={DisciplinasScreen} />
          <Drawer.Screen name="Tarefas" component={TarefasScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
