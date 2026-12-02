import { Stack } from "expo-router";
import { CarritoProvider } from "../src/context/CarritoContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
    return (
        <CarritoProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7'}} edges={['bottom']}>
                <Stack
                    screenOptions={{
                        headerStyle: {backgroundColor: '#1C1C1E'},
                        headerTintColor: '#FFFFFF',
                        headerTitleStyle: {fontWeight: 'bold'},
                    }}
                >
                    {/* Pantalla principal de la app */}
                    <Stack.Screen
                    name="index"
                    options={{ title: 'Catálogo de Vinilos' }}
                    />
                    {/* Pantalla de detalle de un vinilo */}
                    <Stack.Screen
                    name="[id]"
                    options={{ title: 'Detalle del Vinilo' }}
                    />
                    {/* Pantalla del carrito de compras */}
                    <Stack.Screen
                    name="carrito"
                    options={{ title: 'Mi Carrito' }}
                    />
                </Stack>
            </SafeAreaView>
        </CarritoProvider>
    );
}