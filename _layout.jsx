import { Stack } from "expo-router"


export default function Layout() {
    return (

        // <Stack screenOptions={{   // para configurar geral
            
        // }}></Stack>




        <Stack screenOptions>

            <Stack.Screen
            name="index"
            options={{
                    title: "Tela Principal",
                    animation: "slide_from_right"
                } } 
                />

            <Stack.Screen
            name="explorer" 
            options={{
                title: "Explorer",
                headerTintColor: "#ff0000",
                animation: "slide_from_right"
            } } 
            />


        </Stack>

    )
}