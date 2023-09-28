import { StyleSheet, Text, View, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const Welcome = ({ navigation }) => {
  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>Welcome</Text>
        <Button title="Back" onPress={() => navigation.goBack()} />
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
  }
});

export default Welcome;