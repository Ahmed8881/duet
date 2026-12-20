import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

export default function App() {
  const dark = useColorScheme() === 'dark';
  const color = dark ? '#F2F2F2' : '#111111';

  return (
    <View style={[styles.container, { backgroundColor: dark ? '#000000' : '#FFFFFF' }]}>
      <Text accessibilityRole="header" style={[styles.title, { color }]}>
        Duet
      </Text>
      <Text style={[styles.subtitle, { color }]}>Your WhatsApp, on a second phone.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 40, fontWeight: '700' },
  subtitle: { marginTop: 8, fontSize: 16, opacity: 0.7, textAlign: 'center' },
});
