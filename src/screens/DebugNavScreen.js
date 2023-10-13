import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from 'react-native';

const DebugNavScreen = ({ navigation }) => {
  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.content}>
        <Text style={textStyles.title}>Nav Screen</Text>
        <Button title="To Welcome" style={components.button} onPress={() => navigation.navigate("welcome_screen")} />
        <Button title="To Login" style={components.button} onPress={() => navigation.navigate("login_screen")} />
        <Button title="To Signup" style={components.button} onPress={() => navigation.navigate("signup_screen")} />
         <Button title="To topics" style={components.button} onPress={() => navigation.navigate("topics_screen")} />
         <Button title="To opinions" style={components.button} onPress={() => navigation.navigate("opinions_screen")} />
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

const components = StyleSheet.create({
  button: {
    margin: 10,
  }
});

export default DebugNavScreen;