import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.topBar}>

      </View>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>myPrompt</Text>
        <Text style={textStyles.textStyle}>Hello How aree you?</Text>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1F2D',
    alignItems: 'center',
  },

  topBar: {
    backgroundColor: '#091620',
    height: '7%',
    position: 'absolute',
    width: '100%',
    top: 0,
  },

  content: {
    top: '7%',
    justifyContent: 'top',
  }
});

const textStyles = StyleSheet.create({
  title: {
    color: '#F4F1DE',
    fontSize: 60,
    fontFamily: 'sans-serif',
    position: 'relative',
    //top: '0%',
  },

  textStyle: {
    fontWeight: 'bold',
    color: '#F4F1DE',
  }
});

