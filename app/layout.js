import { Stack } from 'expo-router';
import { AppStateProvider } from '../components/context/AppStateContext';
import { PaperProvider } from 'react-native-paper';

export default function RootLayout() {
  return (
    <AppStateProvider>
      <PaperProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </PaperProvider>
    </AppStateProvider>
  );
}