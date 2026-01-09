import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ChatBot from './components/ChatBot';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ChatBot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
