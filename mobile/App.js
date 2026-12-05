
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./screens/Home";
import Vestibulares from "./screens/Vestibulares";
import Livros from "./screens/Livros";

const Stack = createNativeStackNavigator();

export default function App() {

    return (
        <NavigationContainer>

            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#0F172A"
                    },
                    headerTintColor: "#FFFFFF",
                    headerTitleStyle: {
                        fontWeight: "bold"
                    },
                    headerShadowVisible: false
                }}
            >

                <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="Vestibulares"
                    component={Vestibulares}
                />

                <Stack.Screen
                    name="Livros"
                    component={Livros}
                />

            </Stack.Navigator>

        </NavigationContainer>
    );
}
